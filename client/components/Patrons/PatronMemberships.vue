<script setup lang="ts">
import type { PatronMembership } from "~/types";
import { PatronMembershipStatus } from "~/types/enums";

defineProps<{
  memberships: PatronMembership[];
}>();

const emit = defineEmits<{
  logout: [];
}>();

const { getPatronMembershipStatus } = useConstants();
const { dayjs } = useDate();

const isActive = (m: PatronMembership) =>
  m.status === PatronMembershipStatus.ACTIVE;
</script>

<template>
  <div class="border border-border rounded-md p-4 grid gap-4">
    <div class="flex items-center justify-between flex-wrap gap-2">
      <div>
        <p class="text-sm text-pale">{{ $t("loggedInAsPatron") }}</p>
        <h2 class="text-lg font-medium">{{ $t("membershipOnThisPage") }}</h2>
      </div>
      <UButton variant="soft" color="gray" @click="emit('logout')">
        {{ $t("logout") }}
      </UButton>
    </div>

    <NoItems v-if="!memberships.length" />

    <div
      v-for="m in memberships"
      :key="m.id"
      class="flex items-center justify-between flex-wrap gap-2 text-sm"
    >
      <div class="flex flex-col">
        <span class="font-medium">{{ m.memberName }}</span>
        <span class="text-pale">{{ m.name }}</span>
      </div>
      <div class="flex flex-col items-end gap-1">
        <UBadge
          variant="soft"
          :color="(getPatronMembershipStatus(m.status)?.color as any) || 'gray'"
        >
          {{ getPatronMembershipStatus(m.status)?.label || m.status }}
        </UBadge>
        <span class="text-pale">
          {{ isActive(m) ? "Expires" : "Ended" }}
          {{ dayjs(m.durationEnd).format("L LT") }}
        </span>
      </div>
    </div>
  </div>
</template>
