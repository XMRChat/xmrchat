<script lang="ts" setup>
import type { TipContent } from "#components";
import type { TipCreationResponse, TipReplySettings } from "~/types";
import { PatronMembershipStatus, TipDisplayMode } from "~/types/enums";

definePageMeta({
  hideHeaderLogin: true,
});

const route = useRoute();
const { axios } = useApp();
const streamerId = computed(() => route.params.streamerId as string);
const { getStreamerPage } = useServices();
const { state: generalState } = useGeneralStore();
const contentRef = ref<InstanceType<typeof TipContent> | undefined>();
const patronStore = usePatronStore();

const { data, pending, refresh, error } = await useLazyAsyncData(
  `streamer-${streamerId.value}`,
  async () => {
    const pageR = getStreamerPage(streamerId.value);
    const superDmStateR = axios.get<{ active: boolean; configured: boolean }>(
      `/super-dms/${streamerId.value}/settings/state`,
    );

    const tipReplySettingsR = axios.get<{ settings: TipReplySettings }>(
      `/tip-replies/${streamerId.value}/settings`,
    );

    const patronStateR = axios.get<{ active: boolean }>(
      `/patrons/${streamerId.value}/state`,
    );

    const [
      page,
      { data: superDmState },
      { data: tipReplySettings },
      { data: patronState },
    ] = await Promise.all([
      pageR,
      superDmStateR,
      tipReplySettingsR,
      patronStateR,
    ]);
    return {
      page,
      superDmState,
      tipReplySettings,
      patronState,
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

const { data: reservedNames } = useLazyAsyncData(
  `streamer-${streamerId.value}-reserved-names`,
  async () => {
    const { data } = await axios.get<{ names: string[] }>(
      `/patrons/${streamerId.value}/reserved-names`,
    );
    return data.names;
  },
  { server: false },
);

const patronMemberName = computed(() => {
  const memberships =
    patronStore.patron?.memberships.filter(
      (m) => m.page.path === streamerId.value,
    ) || [];
  const active = memberships.find(
    (m) => m.status === PatronMembershipStatus.ACTIVE,
  );
  return (active || memberships[0])?.memberName;
});

if (error.value) {
  throw createError(error.value);
}

const createdTip = ref<TipCreationResponse | undefined>(undefined);
const paymentModalActive = ref(false);

const handlePayment = (data: TipCreationResponse) => {
  paymentModalActive.value = true;
  createdTip.value = data;
};

const cancelPayment = () => {
  paymentModalActive.value = false;
  createdTip.value = undefined;
};

const handlePaid = () => {
  paymentModalActive.value = false;
  createdTip.value = undefined;
  contentRef.value?.reset();
};

const { t } = useI18n();
defineOgImage(false);
useStreamerIdSeoMeta(computed(() => data.value?.page));
</script>

<template>
  <div class="inner pt-4">
    <PendingView :pending="pending" :error="error">
      <template v-if="data">
        <StreamerHeader
          class="pt-2"
          :bannerUrl="data.page.coverImage.compressed || data.page.coverImage.url"
          :liveStreams="data.page.liveStreams"
          :logoUrl="data.page.logo.compressed || data.page.logo.url"
          :name="data.page.name"
          :links="data.page.links"
          :superDmActive="data.superDmState.active"
          :patronActive="data.patronState.active"
          :patronName="patronMemberName"
          :streamerId="streamerId"
          :bio="data.page.bio"
          :tipGoal="data.page.tipGoal"
          :fiat="data.page.fiat"
          :xmrUnit="data.page.xmrUnit"
        />
        <TipContent
          ref="contentRef"
          :streamerId="streamerId"
          :streamerPage="data.page"
          :superDmActive="data.superDmState.active"
          :tipReplySettings="data.tipReplySettings.settings"
          :memberNames="reservedNames"
          :patronName="patronMemberName"
          @done="handlePayment"
        />
        <TipPaymentModal
          :createdTip="createdTip"
          :slug="streamerId"
          v-model:active="paymentModalActive"
          @cancel="cancelPayment"
          @paid="handlePaid"
        />
      </template>
    </PendingView>
  </div>
</template>

<style scoped lang="scss"></style>
