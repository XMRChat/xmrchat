<script setup lang="ts">
import type { StreamerPage, Tip, TipReplySettings } from "~/types";
import { FiatEnum, TipDisplayMode } from "~/types/enums";
import { formatXmrAmount, unitsToXmr } from "~/utils";

const props = defineProps<{
  slug: string;
  page?: StreamerPage | null;
  tipReplySettings?: TipReplySettings;
}>();

const { getTips: getTipsApi } = useServices();
const { state: generalState } = useGeneralStore();
const { relativeDate, dayjs } = useDate();

const { xmrToFiat } = useXmrPrice();
const { money } = useMoney();
const { t, locale } = useI18n();
const { markdownAndSanitize } = useMarkdown();

const { data, refresh, pending, error } = useLazyAsyncData(
  `recent-tips-${props.slug}`,
  () => getTipsApi(props.slug),
  { server: false },
);

const interval = ref<NodeJS.Timeout | undefined>(undefined);

onMounted(() => startTipsInterval());
onBeforeUnmount(() => stopTipsInterval());

const startTipsInterval = () => {
  stopTipsInterval();
  interval.value = setInterval(() => refresh(), 10000);
};

const stopTipsInterval = () => {
  clearInterval(interval.value);
};

const getComputedPrice = (amount?: string) => {
  const xmr = unitsToXmr(amount);
  const fiat = xmrToFiat(xmr, props.page?.fiat);
  return generalState.tipDisplayValue === TipDisplayMode.XMR
    ? formatXmrAmount(xmr, props.page?.xmrUnit)
    : money(fiat.toFixed(2), props.page?.fiat);
};

const getTipDate = (item: Tip) => {
  if (!props.page?.displayTipDates) return undefined;
  const intlLocale = locale.value === "pcm" ? "en" : locale.value;
  return new Intl.DateTimeFormat(intlLocale, {
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).format(dayjs(item.createdAt).toDate());
};

const { getFiat } = useConstants();
const { getDisappearText } = useTip({
  page: computed(() => props.page),
});
</script>

<template>
  <div class="sidebar scrollbar">
    <div class="flex justify-between gap-2 items-center pb-2">
      <h3 class="font-medium text-lg">
        {{ t("recentTips") }}
      </h3>
      <UTooltip
        :text="
          t('tipDisplayValueTooltip', {
            fiat: getFiat(page?.fiat || FiatEnum.USD).name,
          })
        "
        :popper="{ placement: 'top' }"
      >
        <TipValueToggle
          v-model="generalState.tipDisplayValue"
          :fiat="page?.fiat"
          :xmrUnit="page?.xmrUnit"
        />
      </UTooltip>
    </div>
    <PendingView :error="error">
      <div v-if="pending && !data" class="">
        <div class="flex flex-col gap-3 border-border border rounded-md p-3">
          <div v-for="x in 2" class="flex flex-col gap-2">
            <USkeleton class="h-4 w-[100px]" />
            <USkeleton class="h-4 w-[60px]" />
            <USkeleton class="h-4 w-full" />
            <USkeleton class="h-4 w-[100px]" />
          </div>
        </div>
      </div>
      <div class="empty text-pale" v-else-if="!data?.length">
        <UIcon name="i-heroicons-moon" class="empty-icon"></UIcon>
        <span class="empty-text">{{ t("noRecentTips") }}</span>
      </div>
      <template v-else>
        <div class="messages">
          <RecentTipItem
            v-for="item in data"
            :item="item"
            :slug="slug"
            :disappearText="getDisappearText(item.createdAt)"
            :computedPrice="getComputedPrice(item.payment?.amount)"
            :date="getTipDate(item)"
            :message="markdownAndSanitize(item?.message)"
            :name="page?.name || page?.path"
            :replySettings="tipReplySettings"
          />
        </div>
      </template>
    </PendingView>
  </div>
</template>

<style scoped lang="scss">
.sidebar {
  .empty {
    @apply p-6 border-border border flex items-center flex-col rounded-md;
    .empty-icon {
      @apply text-3xl;
    }
    .empty-text {
      @apply text-sm mt-1;
    }
  }
  .messages {
    @apply py-3 border-border border rounded-md flex flex-col gap-4 max-h-[400px] overflow-auto;
    .item {
      @apply px-3;

      overflow-wrap: break-word;
    }
  }
}
</style>
