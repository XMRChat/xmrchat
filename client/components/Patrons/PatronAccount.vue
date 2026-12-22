<script setup lang="ts">
import useVuelidate from "@vuelidate/core";
import type { Patron } from "~/types";
import { PatronMembershipStatus } from "~/types/enums";

const props = defineProps<{
  patron?: Patron;
}>();

const emit = defineEmits<{
  logout: [];
}>();

const { updateContacts } = usePatronStore();
const { getPatronSavedKey } = usePatronKeys();
const { getPatronMembershipStatus } = useConstants();
const { dayjs } = useDate();
const { toStreamer, toPatronCreate } = useRouteLocation();
const { maxLength } = useValidations();
const toast = useToast();

const { data: savedKey, pending: keyPending } = useLazyAsyncData(
  "patron-account-saved-key",
  () => getPatronSavedKey(),
  { server: false },
);

const isActive = (status: string) => status === PatronMembershipStatus.ACTIVE;

const destinationOf = (channel: string) =>
  props.patron?.contacts?.find((c) => c.channel === channel)?.destination || "";

const state = reactive({
  form: {
    email: destinationOf("email"),
    signal: destinationOf("signal"),
    // simplex: destinationOf("simplex"),
  },
  loading: false,
});

watch(
  () => props.patron?.contacts,
  () => {
    state.form.email = destinationOf("email");
    state.form.signal = destinationOf("signal");
    // state.form.simplex = destinationOf("simplex");
  },
);

const v = useVuelidate(
  {
    email: { maxLength: maxLength(255) },
    signal: { maxLength: maxLength(255) },
    // simplex: { maxLength: maxLength(255) },
  },
  state.form,
);

const { getValidationAttrs } = useValidations(v);

const handleUpdateContacts = async () => {
  const valid = await v.value.$validate();
  if (!valid) return;

  try {
    state.loading = true;
    await updateContacts({
      email: state.form.email || undefined,
      signal: state.form.signal || undefined,
      // simplex: state.form.simplex || undefined,
    });
    toast.add({
      description: "Contact information updated.",
      color: "green",
    });
  } catch (error) {
    toast.add({ description: getErrorMessage(error), color: "red" });
  } finally {
    state.loading = false;
  }
};
</script>

<template>
  <div>
    <PageTitle
      :title="$t('patronAccountTitle')"
      :description="$t('patronAccountDes')"
    />

    <div class="flex justify-end mb-10">
      <UButton variant="soft" color="red" @click="emit('logout')">
        {{ $t("logout") }}
      </UButton>
    </div>

    <div class="flex flex-col gap-16">
      <div>
        <h2 class="text-lg font-medium">{{ $t("memberships") }}</h2>
        <p class="text-sm text-pale mb-4">
          {{ $t("joinedPagesAsPatron") }}
        </p>

        <NoItems v-if="!patron?.memberships?.length" />

        <div v-else class="grid gap-4">
          <UCard
            v-for="m in patron?.memberships"
            :ui="{ body: { padding: 'p-4 sm:p-4' } }"
          >
            <div class="flex justify-between flex-wrap gap-2 w-full">
              <div class="flex items-center gap-3">
                <GeneralImage
                  :url="m.page?.logo?.thumbnail || m.page?.logo?.url"
                  variant="logo"
                  class="w-12 h-12"
                />
                <div class="flex flex-col">
                  <UButton
                    :to="toStreamer(m.page?.path)"
                    variant="link"
                    class="font-medium"
                    :padded="false"
                  >
                    {{ m.page?.name || m.page?.path }}
                  </UButton>
                  <span>
                    {{
                      $t("patronNameMember", { memberName: m.memberName })
                    }}</span
                  >
                  <span class="text-pale">{{ m.name }}</span>
                </div>
              </div>
              <div class="flex ms-auto">
                <div class="flex flex-col items-end gap-1">
                  <UBadge
                    variant="soft"
                    :color="getPatronMembershipStatus(m.status)?.color as any"
                  >
                    {{ getPatronMembershipStatus(m.status)?.label || m.status }}
                  </UBadge>
                  <div class="text-pale mt-auto">
                    {{ isActive(m.status) ? "Expires" : "Ended" }}
                    {{ dayjs(m.durationEnd).format("L LT") }}
                  </div>
                  <UButton
                    :to="toPatronCreate(m.page?.path)"
                    variant="link"
                    size="sm"
                    class="mt-1"
                    :padded="false"
                  >
                    {{ $t("renewMembership") }}
                    <UIcon name="i-heroicons-arrow-right" />
                  </UButton>
                </div>
              </div>
            </div>
          </UCard>
        </div>
      </div>

      <div>
        <h2 class="text-lg font-medium">{{ $t("recoveryKey") }}</h2>
        <p class="text-sm text-pale mb-4">
          {{ $t("recoverySavedBrowser") }}
        </p>

        <div v-if="keyPending" class="grid gap-2">
          <USkeleton class="h-4 w-16" />
          <USkeleton class="h-10 w-full" />
        </div>

        <UFormGroup v-else-if="savedKey" :label="$t('recoveryKey')">
          <CopyInput
            :text="savedKey.mnemonic"
            :showIcon="false"
            buttonVariant="soft"
          />
        </UFormGroup>

        <NoItems v-else :text="$t('noSavedKeyBrowser')" />
      </div>

      <div>
        <h2 class="text-lg font-medium">{{ $t("contacts") }}</h2>
        <p class="text-sm text-pale mb-4">
          {{ $t("receivePatronRenewalReminder") }}
        </p>

        <div class="">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <UFormGroup
              :label="$t('emailOptional')"
              :error="getValidationAttrs('email').error"
            >
              <UInput
                v-model="state.form.email"
                @blur="getValidationAttrs('email').onBlur"
              />
            </UFormGroup>

            <UFormGroup
              :label="$t('signalOptional')"
              :error="getValidationAttrs('signal').error"
            >
              <UInput
                v-model="state.form.signal"
                @blur="getValidationAttrs('signal').onBlur"
              />
            </UFormGroup>

            <!-- 
            <UFormGroup
              label="SimpleX URL (Optional)"
              :error="getValidationAttrs('simplex').error"
            >
              <UInput
                v-model="state.form.simplex"
                @blur="getValidationAttrs('simplex').onBlur"
              />
            </UFormGroup>
            -->
          </div>

          <div class="mt-4">
            <UButton :loading="state.loading" @click="handleUpdateContacts">
              {{ $t("updateContacts") }}
            </UButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
