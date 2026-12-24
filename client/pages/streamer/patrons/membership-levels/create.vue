<script setup lang="ts"></script>

<template>
  <div>
    <PageTitle
      :title="$t('createMembershipLevel')"
      :description="$t('createNewMembershipLevel')"
    />
    <MembershipLevelModifyForm />
  </div>
</template>
