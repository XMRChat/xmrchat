<script setup lang="ts">
const { state } = useAuthStore();
</script>

<template>
  <div>
    <PageTitle
      :title="$t('changePassword')"
      :description="$t('updateYourLoginPassword')"
    ></PageTitle>
    <div class="pb-4 text-center">
      <span>{{ $t("email") }}: </span>
      <span class="text-pale text-sm">{{ state.user?.email }}</span>
    </div>
    <ResetPasswordForm />
    <UDivider class="my-10" />
    <LogoutAllSessions />
    <template v-if="state.page">
      <UDivider class="my-10" />
      <PageTitle title="Cohosts" description="Manage your cohosts" />
      <Cohosts />
    </template>
  </div>
</template>

<style scoped></style>
