<script setup lang="ts">
import type { PatronMembership } from "~/types";

const { t } = useI18n();
const { axios } = useApp();
const { dayjs } = useDate();

const { data, pending } = useLazyAsyncData(
  async () => {
    const { data } = await axios.get<{ memberships: PatronMembership[] }>(
      `/patrons/memberships/expired`,
    );
    return data.memberships;
  },
  {
    server: false,
  },
);

const columns = [
  {
    key: "memberName",
    label: t("name"),
  },
  {
    key: "name",
    label: t("membershipLevel"),
  },
  {
    key: "durationStart",
    label: t("start"),
  },
  {
    key: "durationEnd",
    label: t("end"),
  },
];
</script>

<template>
  <div>
    <h2 class="text-lg font-medium mb-4">{{ $t("expiredMemberships") }}</h2>
    <UProgress
      v-if="pending"
      animation="carousel"
      class="max-w-[280px] m-auto mb-4"
    />
    <UTable
      :rows="data || []"
      :columns="columns"
      class="border border-border rounded-md"
      :ui="{
        td: { base: 'whitespace-normal text-text dark:text-text' },
      }"
    >
      <template #durationStart-data="{ row }">
        <span>{{ dayjs(row.durationStart).format("L LT") }}</span>
      </template>
      <template #durationEnd-data="{ row }">
        <span>{{ dayjs(row.durationEnd).format("L LT") }}</span>
      </template>
      <template #empty-state>
        <NoItems />
      </template>
    </UTable>
  </div>
</template>
