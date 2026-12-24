<script setup lang="ts">
const { state } = useAuthStore();
</script>

<template>
  <div>
    <PageTitle
      :title="$t('changePassword')"
      :description="$t('updateYourLoginPassword')"
    ></PageTitle>
    <ResetPasswordForm />
    <UDivider class="my-10" />
    <LogoutAllSessions />
    <template v-if="state.page">
      <UDivider class="my-10" />
      <PageTitle title="Cohosts" description="Manage your cohosts" />
      <Cohosts />
    </template>
    <UDivider class="my-10" />
    <div class="pb-4">
      <PageTitle :title="$t('email')" :description="state.user?.email" />
      <div class="w-full max-w-[400px] m-auto">
        <UAlert
          :ui="{ description: 'text-sm' }"
          color="primary"
          variant="soft"
          :description="$t('contactSupportForEmailChange')"
        />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
