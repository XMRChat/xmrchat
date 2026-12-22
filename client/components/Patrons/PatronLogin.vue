<script setup lang="ts">
// import { ConfirmModal } from "#components";
import useVuelidate from "@vuelidate/core";

const { required } = useValidations();
const { login } = usePatronStore();
// const { getPatronSavedKey, removePatronSavedKey } = usePatronKeys();
const { getPatronSavedKey } = usePatronKeys();
const toast = useToast();
// const modal = useModal();

const state = reactive({
  phrase: "",
  loading: false,
  // removing: false,
});

const { data: savedKey, pending } = useLazyAsyncData(
  "patron-saved-key",
  () => getPatronSavedKey(),
  { server: false },
);

const v = useVuelidate(
  {
    phrase: { required },
  },
  state,
);

const { getValidationAttrs } = useValidations(v);

const handleLogin = async () => {
  const valid = await v.value.$validate();
  if (!valid) return;

  try {
    state.loading = true;
    await login({ mnemonic: state.phrase });
    state.phrase = "";
    v.value.$reset();
  } catch (error) {
    toast.add({ description: getErrorMessage(error), color: "red" });
  } finally {
    state.loading = false;
  }
};

// const handleRemoveKey = async () => {
//   try {
//     state.removing = true;
//     await removePatronSavedKey();
//     savedKey.value = undefined;
//   } catch (error) {
//     toast.add({ description: getErrorMessage(error), color: "red" });
//   } finally {
//     state.removing = false;
//   }
// };

// const removeKey = () => {
//   modal.open(ConfirmModal, {
//     title: "Remove recovery key",
//     text: "This removes the recovery key from this browser only. Make sure you have it saved elsewhere if you still need it.",
//     color: "red",
//     onConfirm: () => handleRemoveKey(),
//   });
// };
</script>

<template>
  <div class="grid gap-4">
    <PageTitle
      :title="$t('patronLoginTitle')"
      :description="$t('patronLoginDes')"
    />

    <div class="grid gap-3">
      <div>
        <h2 class="text-lg font-medium">{{ $t("savedRecoveryKey") }}</h2>
        <p class="text-sm text-pale">
          {{ $t("recoverySavedBrowser") }}
        </p>
      </div>

      <div v-if="pending" class="grid gap-2">
        <USkeleton class="h-4 w-16" />
        <USkeleton class="h-10 w-full" />
      </div>

      <div v-else-if="savedKey" class="flex items-end gap-2">
        <UFormGroup :label="$t('recoveryKey')" class="flex-grow">
          <CopyInput
            :text="savedKey.mnemonic"
            :showIcon="false"
            buttonVariant="soft"
          />
        </UFormGroup>
        <!-- <UButton
          color="red"
          variant="soft"
          icon="i-heroicons-trash"
          :loading="state.removing"
          @click="removeKey"
        /> -->
      </div>

      <NoItems v-else :text="$t('noSavedKeyBrowser')" />
    </div>

    <div class="pt-4 grid gap-3">
      <UFormGroup
        :label="$t('recoveryPhrase')"
        :error="getValidationAttrs('phrase').error"
      >
        <UTextarea
          v-model="state.phrase"
          :rows="3"
          autocomplete="off"
          autocapitalize="none"
          spellcheck="false"
          placeholder="word1 word2 word3 ..."
          @blur="getValidationAttrs('phrase').onBlur"
        />
      </UFormGroup>
      <div>
        <UButton @click="handleLogin" :loading="state.loading">
          {{ $t("login") }}
        </UButton>
      </div>
    </div>
  </div>
</template>
