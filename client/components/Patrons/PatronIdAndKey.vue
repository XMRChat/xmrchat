<script setup lang="ts">
defineProps<{
  mnemonic?: string;
}>();

const emit = defineEmits<{
  saved: [];
}>();
</script>

<template>
  <div class="grid gap-2 mb-4">
    <UAlert color="primary" variant="subtle">
      <template #title> {{ $t("savePatronRecoveryKeyTitle") }} </template>
      <template #description>
        {{ $t("savePatronRecoveryKeyDes") }}
      </template>
    </UAlert>

    <UFormGroup :label="$t('recoveryKey')">
      <CopyInput :text="mnemonic" :showIcon="false" buttonVariant="soft" />
    </UFormGroup>
    <div class="flex justify-center">
      <UButton @click="emit('saved')" size="lg">
        {{ $t("ISavedRecoveryKey") }}
      </UButton>
    </div>
  </div>
</template>

<style scoped></style>
