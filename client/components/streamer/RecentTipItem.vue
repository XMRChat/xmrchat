<script setup lang="ts">
import type { Tip, TipReplySettings } from "~/types";
import { PatronMembershipStatus } from "~/types/enums";

const props = defineProps<{
  item: Tip;
  slug: string;
  disappearText?: string;
  computedPrice?: string;
  date?: string;
  message?: string;
  replySettings?: TipReplySettings;
  name?: string;
}>();

const { getPageTierColor } = useConstants();
const { toggleTipLike, toggleReplyLike } = useServices();
const patronStore = usePatronStore();

const tier = computed(() => props.item.pageTipTier);
const tierColor = computed(() => tier.value?.color);

const itemStyle = computed(() => {
  if (!tierColor.value) return undefined;
  return {
    color: getForegroundColor(tierColor.value),
  };
});

const headingStyle = computed(() => {
  if (!tierColor.value) return undefined;
  return {
    backgroundColor: getPageTierColor(tierColor.value)?.headerColor,
    padding: "8px",
  };
});

const messageStyle = computed(() => {
  if (!tierColor.value) return undefined;
  return {
    backgroundColor: tierColor.value,
    padding: "8px",
  };
});

const amountClass = computed(() => {
  return tierColor.value ? "" : "text-primary";
});

const tipLikeClass = computed(() => {
  if (tierColor.value) {
    return "tip-like hover:bg-transparent";
  }

  return [
    "hover:text-primary hover:bg-transparent",
    props.item.likedByMe ? "text-primary" : "text-default",
  ];
});

const REPLY_PREVIEW_LENGTH = 180;

const reply = computed(() => props.item.tipReplies?.[0]);
const isReplyExpanded = ref(false);

const replyPreview = computed(() => {
  const message = reply.value?.message ?? "";
  const isLong = message.length > REPLY_PREVIEW_LENGTH;
  const showFull = !isLong || isReplyExpanded.value;

  return {
    text: showFull ? message : message.slice(0, REPLY_PREVIEW_LENGTH),
    showEllipsis: isLong && !isReplyExpanded.value,
    showToggle: isLong,
    toggleLabel: isReplyExpanded.value ? "show less" : "show more",
  };
});

const toggleReply = () => {
  isReplyExpanded.value = !isReplyExpanded.value;
};

const replyStyle = computed(() => tipReplyStyle(props.replySettings));

const canLike = computed(() => {
  if (!patronStore.isLoggedIn || !patronStore.patron) return false;
  return patronStore.patron.memberships.some(
    (m) =>
      m.page.path === props.slug && m.status === PatronMembershipStatus.ACTIVE,
  );
});

const tipLikePending = ref(false);
const replyLikePending = ref(false);

const applyLikeResult = (
  target: { likesCount?: number; likedByMe?: boolean },
  result: { liked: boolean; likesCount: number },
) => {
  target.likedByMe = result.liked;
  target.likesCount = result.likesCount;
};

const handleTipLike = async () => {
  if (!canLike.value || tipLikePending.value) return;

  const previous = {
    likedByMe: !!props.item.likedByMe,
    likesCount: props.item.likesCount ?? 0,
  };
  props.item.likedByMe = !previous.likedByMe;
  props.item.likesCount = previous.likesCount + (previous.likedByMe ? -1 : 1);

  tipLikePending.value = true;
  try {
    const result = await toggleTipLike(props.item.id);
    applyLikeResult(props.item, result);
  } catch {
    props.item.likedByMe = previous.likedByMe;
    props.item.likesCount = previous.likesCount;
  } finally {
    tipLikePending.value = false;
  }
};

const handleReplyLike = async () => {
  const replyItem = reply.value;
  if (!canLike.value || !replyItem || replyLikePending.value) return;

  const previous = {
    likedByMe: !!replyItem.likedByMe,
    likesCount: replyItem.likesCount ?? 0,
  };
  replyItem.likedByMe = !previous.likedByMe;
  replyItem.likesCount = previous.likesCount + (previous.likedByMe ? -1 : 1);

  replyLikePending.value = true;
  try {
    const result = await toggleReplyLike(replyItem.id);
    applyLikeResult(replyItem, result);
  } catch {
    replyItem.likedByMe = previous.likedByMe;
    replyItem.likesCount = previous.likesCount;
  } finally {
    replyLikePending.value = false;
  }
};

const likeIcon = (liked?: boolean) =>
  liked ? "i-heroicons-hand-thumb-up-solid" : "i-heroicons-hand-thumb-up";

watch(
  () => reply.value?.message,
  () => {
    isReplyExpanded.value = false;
  },
);
</script>

<template>
  <div class="px-3">
    <div
      :class="['rounded-md overflow-hidden', { 'has-tier-color': tierColor }]"
      :style="[itemStyle, 'overflow-wrap: break-word']"
    >
      <div :style="headingStyle">
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-1 pb-1">
            <TipSourceIcon v-if="item.source" :source="item.source" />
            <UTooltip
              v-if="item.patronLevelName"
              :text="item.patronLevelName"
              :popper="{ placement: 'top' }"
            >
              <UIcon name="i-heroicons-star" class="w-4 h-4" />
            </UTooltip>
            <p
              class="text-base font-medium"
              :class="{ 'opacity-80': item.private }"
            >
              {{ item.private ? $t("private.title") : item.name }}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <span v-if="date" class="text-sm opacity-80">{{ date }}</span>
            <UTooltip
              v-if="disappearText"
              :popper="{ placement: 'top' }"
              :text="disappearText"
            >
              <UIcon name="i-heroicons-clock" class="opacity-80" />
            </UTooltip>
          </div>
        </div>
        <div class="flex items-center justify-between gap-2 pb-1">
          <span :class="['flex font-medium ', amountClass]">
            {{ computedPrice }}
          </span>
          <div
            v-if="item.likesCount || canLike"
            class="flex items-center gap-2"
          >
            <UButton
              type="button"
              variant="ghost"
              :disabled="!canLike"
              :padded="false"
              :class="tipLikeClass"
              @click="handleTipLike"
            >
              <UIcon :name="likeIcon(item.likedByMe)" size="16" />
              <span v-if="item.likesCount" class="text-xs">{{
                item.likesCount
              }}</span>
            </UButton>
          </div>
        </div>
      </div>

      <div :style="messageStyle" v-if="message || item.private">
        <p v-if="item.private" class="opacity-80">
          {{ $t("tipPrivateMessage") }}
        </p>
        <div v-else v-html="message" />
      </div>
    </div>

    <div v-if="reply">
      <div class="mt-1 p-1.5 rounded-md" :style="replyStyle">
        <span>{{ name }} replied:</span>
        <p class="mt-0.5">
          {{ replyPreview.text
          }}<template v-if="replyPreview.showEllipsis">...</template>
          <UButton
            v-if="replyPreview.showToggle"
            type="button"
            class="ms-1 text-inherit underline hover:opacity-80 hover:text-inherit"
            size="xs"
            variant="link"
            :padded="false"
            @click="toggleReply"
          >
            {{ replyPreview.toggleLabel }}
          </UButton>
        </p>
        <div class="mt-1 flex items-center justify-end gap-1">
          <UButton
            v-if="reply?.likesCount || canLike"
            type="button"
            variant="ghost"
            :disabled="!canLike"
            :padded="false"
            :class="['hover:opacity-80 hover:bg-transparent text-inherit']"
            @click="handleReplyLike"
          >
            <UIcon :name="likeIcon(reply?.likedByMe)" size="16" />
            <span v-if="reply?.likesCount" class="text-sm">{{
              reply?.likesCount
            }}</span>
          </UButton>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.has-tier-color {
  a {
    color: inherit !important;
    text-decoration-color: inherit !important;
  }

  .tip-like {
    color: inherit !important;

    &:hover {
      color: inherit !important;
    }
  }
}
</style>
