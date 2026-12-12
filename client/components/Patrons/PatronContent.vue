<script setup lang="ts">
import useVuelidate from "@vuelidate/core";
import type {
  MembershipCreateResponse,
  MembershipLevel,
  PatronFormFields,
  PatronMember,
} from "~/types";
import { FiatEnum, TipDisplayMode } from "~/types/enums";

const props = defineProps<{
  streamerId: string;
  pageName?: string;
  membershipLevels: MembershipLevel[];
  activeMembers: PatronMember[];
  reservedNames?: string[] | null;
  // Prefill name when the patron already has a membership on this page.
  existingName?: string;
  hasActiveMembership?: boolean;
  fiat?: FiatEnum;
}>();

const emit = defineEmits<{
  done: [{ created: MembershipCreateResponse; form: PatronFormFields }];
  login: [];
  nameUpdated: [];
}>();

const { axios } = useApp();
const patronStore = usePatronStore();
const { state: generalState } = useGeneralStore();
const { xmrToFiat } = useXmrPrice();
const { money } = useMoney();
const { getFiat } = useConstants();
const { t } = useI18n();
const { required, minLength, maxLength, alphanumericSpaces, notMemberName } =
  useValidations();

const getComputedPrice = (xmr?: number) => {
  if (xmr == null) return "";
  const fiat = xmrToFiat(xmr, props.fiat);
  return generalState.tipDisplayValue === TipDisplayMode.XMR
    ? `${xmr} XMR`
    : money(fiat.toFixed(2), props.fiat);
};

interface State {
  form: PatronFormFields;
  loading: boolean;
  errorMessage?: string;
}

const state = reactive<State>({
  form: {
    membershipLevelId: undefined,
    name: undefined,
    email: undefined,
    signal: undefined,
    // simplex: undefined,
  },
  loading: false,
  errorMessage: undefined,
});

const v = useVuelidate<State["form"]>(
  computed(() => ({
    membershipLevelId: { required },
    // Name is only collected here for a new patron. An existing name is
    // changed with its own request.
    ...(props.existingName
      ? {}
      : {
          name: {
            required,
            minLength: minLength(2),
            maxLength: maxLength(40),
            alphanumericSpaces,
            notMemberName: notMemberName(
              computed(() => props.reservedNames || []),
              "This name is already reserved.",
            ),
          },
        }),
    email: { maxLength: maxLength(255) },
    signal: { maxLength: maxLength(255) },
    // simplex: { maxLength: maxLength(255) },
  })),
  toRef(state, "form"),
);

const { getValidationAttrs } = useValidations(v);

const handleSubmit = async () => {
  const valid = await v.value.$validate();
  if (!valid) return;
  state.errorMessage = undefined;

  try {
    state.loading = true;
    // Contact fields are only for a new patron. Logged in patrons keep theirs.
    // An existing page name is not sent as a change.
    const name = props.existingName || state.form.name;
    const { data } = await axios.post<MembershipCreateResponse>(
      `/patrons/${props.streamerId}/memberships`,
      {
        membershipLevelId: state.form.membershipLevelId,
        name,
        ...(patronStore.isLoggedIn
          ? {}
          : {
              email: state.form.email || undefined,
              signal: state.form.signal || undefined,
              // simplex: state.form.simplex || undefined,
            }),
      },
    );
    emit("done", { created: data, form: { ...state.form, name } });
  } catch (error) {
    state.errorMessage = getErrorMessage(error);
  } finally {
    state.loading = false;
  }
};

defineExpose({
  reset: () => {
    v.value.$reset();
    state.form = {
      membershipLevelId: undefined,
      name: undefined,
      email: undefined,
      signal: undefined,
      // simplex: undefined,
    };
  },
});
</script>

<template>
  <div class="pt-4 grid gap-10">
    <div>
      <div class="flex items-center justify-between gap-2 mb-4 flex-wrap">
        <h2 class="text-lg font-medium">Membership Levels</h2>
        <UTooltip
          :text="
            t('tipDisplayValueTooltip', {
              fiat: getFiat(fiat || FiatEnum.USD).name,
            })
          "
          :popper="{ placement: 'top' }"
        >
          <TipValueToggle v-model="generalState.tipDisplayValue" :fiat="fiat" />
        </UTooltip>
      </div>
      <div class="grid gap-3">
        <div
          v-for="level in membershipLevels"
          :class="[
            'border rounded-md p-4 cursor-pointer flex items-center justify-between flex-wrap gap-2',
            state.form.membershipLevelId === level.id
              ? 'border-primary'
              : 'border-border',
          ]"
          @click="state.form.membershipLevelId = level.id"
        >
          <div class="flex flex-col">
            <span class="font-medium">{{ level.name }}</span>
            <span v-if="level.description" class="text-sm text-pale">
              {{ level.description }}
            </span>
          </div>
          <div class="flex flex-col items-end">
            <span class="font-medium">{{ getComputedPrice(level.price) }}</span>
            <!-- TODO: make it using i18n count -->
            <span class="text-sm text-pale">{{ level.duration }} days</span>
          </div>
        </div>
        <NoItems v-if="!membershipLevels.length" />
      </div>
      <p
        v-if="getValidationAttrs('membershipLevelId').error"
        class="text-sm text-red-500 mt-2"
      >
        {{ getValidationAttrs("membershipLevelId").error }}
      </p>
    </div>

    <GeneralForm @submit="handleSubmit">
      <div class="grid gap-6">
        <UFormGroup
          v-if="!existingName"
          size="lg"
          label="Patron name"
          :error="getValidationAttrs('name').error"
          name="name"
          help="Only letters, numbers and spaces. This name stays reserved for you while your membership is active and for 30 days after it expires."
        >
          <UInput
            v-model="state.form.name"
            @blur="getValidationAttrs('name').onBlur"
          />
        </UFormGroup>

        <template v-if="!patronStore.isLoggedIn">
          <p>Receive renewal reminder 24 hours before expiration.</p>

          <UFormGroup
            size="lg"
            label="Email  (Optional)"
            :error="getValidationAttrs('email').error"
            name="email"
          >
            <UInput
              v-model="state.form.email"
              @blur="getValidationAttrs('email').onBlur"
            />
          </UFormGroup>

          <UFormGroup
            size="lg"
            label="Signal (Optional)"
            :error="getValidationAttrs('signal').error"
            name="signal"
          >
            <UInput
              v-model="state.form.signal"
              @blur="getValidationAttrs('signal').onBlur"
            />
          </UFormGroup>

          <!--
          <UFormGroup
            size="lg"
            label="SimpleX URL (Optional)"
            :error="getValidationAttrs('simplex').error"
            name="simplex"
          >
            <UInput
              v-model="state.form.simplex"
              @blur="getValidationAttrs('simplex').onBlur"
            />
          </UFormGroup>
          -->
        </template>

        <div v-if="state.errorMessage">
          <UAlert
            color="red"
            :description="state.errorMessage"
            title="Failed to start membership"
          >
          </UAlert>
        </div>

        <div class="flex gap-2">
          <UButton
            size="lg"
            type="submit"
            :loading="state.loading"
            class="flex items-center gap-2 w-fit"
          >
            {{ hasActiveMembership ? "Renew membership" : "Become a Patron" }}
          </UButton>
          <UButton
            v-if="!patronStore.isLoggedIn"
            size="lg"
            variant="soft"
            @click="emit('login')"
          >
            Patron login
          </UButton>
        </div>
      </div>
    </GeneralForm>

    <PatronNameForm
      v-if="hasActiveMembership && existingName"
      :streamerId="streamerId"
      :name="existingName"
      :reservedNames="reservedNames"
      @updated="emit('nameUpdated')"
    />

    <PatronActiveMembers :members="activeMembers" />
  </div>
</template>

<style scoped></style>
