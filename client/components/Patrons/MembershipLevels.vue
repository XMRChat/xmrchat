<script setup lang="ts">
import { ConfirmModal } from "#components";
import type { MembershipLevel } from "~/types";

const { t } = useI18n();
const { toCreateStreamerMembershipLevel, toEditStreamerMembershipLevel } =
  useRouteLocation();
const { axios } = useApp();
const modal = useModal();
const toast = useToast();

const { data, pending, refresh } = useLazyAsyncData(
  async () => {
    const { data } = await axios.get<{ membershipLevels: MembershipLevel[] }>(
      `/patrons/membership-levels`,
    );
    return data.membershipLevels;
  },
  {
    server: false,
  },
);

const columns = [
  {
    key: "name",
    label: t("name"),
  },
  {
    key: "description",
    label: t("description"),
  },
  {
    key: "price",
    label: "Price",
  },
  {
    key: "duration",
    label: "Duration",
  },
  {
    key: "actions",
  },
];

const createDisabled = computed(() => {
  return (data.value?.length || 0) >= 5;
});

const handleDeleteClick = (id: number) => {
  modal.open(ConfirmModal, {
    color: "red",
    title: "Delete membership level",
    text: "Are you sure you want to delete this membership level? Existing patrons will keep their membership.",
    onConfirm: () => handleDelete(id),
  });
};

const handleDelete = async (id: number) => {
  try {
    await axios.delete(`/patrons/membership-levels/${id}`);
    toast.add({
      description: "Membership level deleted.",
      color: "green",
    });
    await refresh();
  } catch (error) {
    toast.add({
      description: getErrorMessage(error),
      color: "red",
    });
  }
};
</script>

<template>
  <div>
    <div class="flex items-center justify-between flex-wrap gap-4 mb-4">
      <h2 class="text-lg font-medium">Membership Levels</h2>
      <div class="flex justify-end">
        <UButton
          :to="toCreateStreamerMembershipLevel()"
          :disabled="createDisabled"
        >
          Create Membership Level
          <span v-if="createDisabled">( Max 5 levels )</span>
        </UButton>
      </div>
    </div>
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
      <template #price-data="{ row }">
        <span>{{ row.price }} XMR</span>
      </template>
      <template #duration-data="{ row }">
        <span>{{ row.duration }} days</span>
      </template>
      <template #actions-data="{ row }">
        <div class="flex gap-2 justify-end">
          <UButton
            variant="ghost"
            color="primary"
            :to="toEditStreamerMembershipLevel(row.id)"
          >
            {{ $t("edit") }}
          </UButton>
          <UButton
            variant="ghost"
            color="red"
            @click="handleDeleteClick(row.id)"
          >
            {{ $t("delete") }}
          </UButton>
        </div>
      </template>
      <template #empty-state>
        <NoItems />
      </template>
    </UTable>
  </div>
</template>
