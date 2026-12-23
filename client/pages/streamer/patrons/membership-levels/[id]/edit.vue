<script setup lang="ts"></script>

<template>
  <div>
    <PageTitle
      :title="$t('editMembershipLevelTitle')"
      :description="$t('editMembershipLevelDes')"
    />
    <MembershipLevelModifyForm />
  </div>
</template>
