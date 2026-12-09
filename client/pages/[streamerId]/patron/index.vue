<script setup lang="ts">
import type { PatronContent } from "#components";
import type {
  MembershipCreateResponse,
  MembershipLevel,
  PatronFormFields,
  PatronMember,
  PatronPageMembership,
} from "~/types";
import { TipDisplayMode } from "~/types/enums";

definePageMeta({
  hideHeaderLogin: true,
});

const route = useRoute();
const { axios } = useApp();
const streamerId = computed(() => route.params.streamerId as string);
const { getStreamerPage, getMyPageMemberships } = useServices();
const { state: generalState } = useGeneralStore();
const { savePatronKey } = usePatronKeys();
const { toPatronAccount } = useRouteLocation();
const toast = useToast();
const contentRef = ref<InstanceType<typeof PatronContent> | undefined>();

const patronStore = usePatronStore();

const { data, pending, error, refresh } = await useLazyAsyncData(
  `streamer-${streamerId.value}-patron`,
  async () => {
    const pageRequest = getStreamerPage(streamerId.value);
    const membershipLevelsRequest = axios.get<{
      membershipLevels: MembershipLevel[];
    }>(`/patrons/${streamerId.value}/membership-levels`);
    const activeMembersRequest = axios.get<{ members: PatronMember[] }>(
      `/patrons/${streamerId.value}/active-members`,
    );
    const [page, { data: membershipLevels }, { data: activeMembers }] =
      await Promise.all([
        pageRequest,
        membershipLevelsRequest,
        activeMembersRequest,
      ]);
    return {
      page,
      membershipLevels: membershipLevels.membershipLevels,
      activeMembers: activeMembers.members,
    };
  },
  {
    transform: (v) => {
      generalState.tipDisplayValue =
        v.page.tipDisplayMode || TipDisplayMode.FIAT;
      return v;
    },
  },
);

const { data: reservedNames, refresh: refreshReservedNames } = useLazyAsyncData(
  `streamer-${streamerId.value}-reserved-names`,
  async () => {
    const { data } = await axios.get<{ names: string[] }>(
      `/patrons/${streamerId.value}/reserved-names`,
    );
    return data.names;
  },
  { server: false },
);

const { data: pageMemberships, refresh: refreshPageMemberships } =
  await useLazyAsyncData(
    `streamer-${streamerId.value}-patron-memberships`,
    async () => {
      if (!patronStore.token) return [] as PatronPageMembership[];
      const { memberships } = await getMyPageMemberships(streamerId.value);
      return memberships;
    },
    { server: false },
  );

const hasActiveMembership = computed(() =>
  (pageMemberships.value || []).some((m) => m.status === "active"),
);

watch(
  () => patronStore.token,
  () => {
    refreshPageMemberships();
    refreshReservedNames();
  },
);

if (error.value) {
  throw createError(error.value);
}

const created = ref<MembershipCreateResponse | undefined>(undefined);
const form = ref<PatronFormFields | undefined>(undefined);
const paymentModalActive = ref(false);
const loginModalActive = ref(false);

const selectedLevel = computed(() =>
  data.value?.membershipLevels.find(
    (l) => l.id === form.value?.membershipLevelId,
  ),
);

const handlePayment = async (payload: {
  created: MembershipCreateResponse;
  form: PatronFormFields;
}) => {
  // No mnemonic when the logged in patron is reused, they already have a key.
  if (payload.created.mnemonic)
    await savePatronKey({ mnemonic: payload.created.mnemonic });

  paymentModalActive.value = true;
  created.value = payload.created;
  form.value = payload.form;
};

const cancelPayment = () => {
  paymentModalActive.value = false;
  created.value = undefined;
  form.value = undefined;
};

const handlePaid = async () => {
  const mnemonic = created.value?.mnemonic;

  paymentModalActive.value = false;
  created.value = undefined;
  form.value = undefined;
  contentRef.value?.reset();

  refreshPageMemberships();
  refresh();
  patronStore.getMe();

  if (!mnemonic) return;
  try {
    await patronStore.login({ mnemonic });
  } catch (error) {
    toast.add({
      description: getErrorMessage(error),
      color: "red",
    });
  }
};

const handleNameUpdated = () => {
  refreshPageMemberships();
  refreshReservedNames();
  refresh();
  patronStore.getMe();
};

defineOgImage(false);
useStreamerIdSeoMeta(computed(() => data.value?.page));

const pageName = computed(() => data.value?.page.name || data.value?.page.path);
</script>

<template>
  <div class="inner pt-4 !max-w-[800px]">
    <PendingView :pending="pending" :error="error">
      <template v-if="data">
        <div class="flex items-center justify-between gap-4 flex-wrap pt-6">
          <div class="flex items-center gap-2">
            <GeneralImage
              :url="data.page.logo.url"
              variant="logo"
              class="logo w-20 h-20"
            />
            <span class="text-lg lg:text-2xl font-bold flex-1">{{
              pageName
            }}</span>
          </div>
          <UButton variant="soft" class="ms-auto" :to="toPatronAccount()">
            My Patron Account
          </UButton>
        </div>

        <div v-if="patronStore.token" class="pt-6">
          <PatronMemberships
            :memberships="pageMemberships || []"
            @logout="patronStore.logout"
          />
        </div>

        <div class="text-sm text-pale pt-6">
          <p v-if="hasActiveMembership">
            Thank you for being a Patron of {{ pageName }}! You can extend your
            membership or update your Patron name below.
          </p>
          <div v-else>
            Become a Patron of {{ pageName }}! Choose a membership level and
            your Patron Name. As a Patron, you'll enjoy:

            <ul class="list-disc list-inside pt-2">
              <li>
                Unique name - while your membership is active, only you will be
                able to send xmrchats with your chosen name
              </li>
              <li>Patron xmrchats are marked with a star icon</li>
              <li>Ability to Like xmrchats</li>
            </ul>
          </div>
        </div>
        <PatronContent
          ref="contentRef"
          :streamerId="streamerId"
          :pageName="pageName"
          :membershipLevels="data.membershipLevels"
          :activeMembers="data.activeMembers"
          :reservedNames="reservedNames"
          :existingName="pageMemberships?.[0]?.memberName"
          :hasActiveMembership="hasActiveMembership"
          :fiat="data.page.fiat"
          @done="handlePayment"
          @login="loginModalActive = true"
          @nameUpdated="handleNameUpdated"
        />

        <PatronLoginModal v-model="loginModalActive" />

        <PatronPaymentModal
          :data="created"
          :name="form?.name"
          :levelName="selectedLevel?.name"
          :levelDuration="selectedLevel?.duration"
          :slug="streamerId"
          v-model:active="paymentModalActive"
          @cancel="cancelPayment"
          @paid="handlePaid"
        />
      </template>
    </PendingView>
  </div>
</template>
