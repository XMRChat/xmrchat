<script lang="ts" setup>
import type { ContentLink, LiveStream, TipGoal } from "~/types";
import type { FiatEnum, XmrUnit } from "~/types/enums";

const props = withDefaults(
  defineProps<{
    logoUrl?: string;
    bannerUrl?: string;
    liveStreams?: LiveStream[];
    showTitle?: boolean;
    name?: string;
    links?: ContentLink[];
    streamerId?: string;
    superDmActive?: boolean;
    patronActive?: boolean;
    patronName?: string;
    bio?: string;
    tipGoal?: TipGoal;
    fiat?: FiatEnum;
    xmrUnit?: XmrUnit;
  }>(),
  {
    showTitle: true,
  },
);

const { toSuperDmCreate, toPatronCreate } = useRouteLocation();
const { liveStream, livePlatforms } = useLiveStreamPlayer(
  computed(() => props.liveStreams),
);

const showLogo = computed(() => !liveStream.value);
const verified = computed(() => props.links?.some((l) => l.verification));
const tipGoalActive = computed(() => props.tipGoal?.isActive);
</script>

<template>
  <div class="streamer-header">
    <LiveStreamPlayer v-if="liveStream" :liveStream="liveStream" />
    <div v-else class="banner-container">
      <GeneralImage variant="banner" :url="bannerUrl" class="banner" />
    </div>
    <div
      :class="[
        'options gap-4',
        { 'flex-col md:flex-row items-start md:items-center': tipGoalActive },
      ]"
    >
      <div class="logo-and-name">
        <div class="flex flex-col items-center ms-4">
          <GeneralImage
            v-if="showLogo"
            :url="logoUrl"
            variant="logo"
            class="logo"
          />

          <div
            v-if="patronActive || superDmActive"
            class="flex flex-col items-center gap-2 mt-4"
          >
            <div v-if="superDmActive" class="relative">
              <!-- <UBadge class="absolute -top-2 right-0 text-xs" size="xs">
                NEW
              </UBadge> -->
              <UButton
                :to="toSuperDmCreate(String(streamerId))"
                size="sm"
                type="button"
                variant="outline"
                icon="i-heroicons-chat-bubble-left-right"
              >
                SuperDM
              </UButton>
            </div>

            <div v-if="patronActive" class="relative">
              <UButton
                :to="toPatronCreate(String(streamerId))"
                size="sm"
                type="button"
                variant="outline"
                icon="i-heroicons-star"
              >
                <span class="flex flex-col gap-0.5 items-start leading-none">
                  <span>Patron</span>
                  <ClientOnly>
                    <span
                      v-if="patronName"
                      class="max-w-[80px] truncate text-[10px] leading-none"
                      :title="patronName"
                    >
                      {{ patronName }}
                    </span>
                  </ClientOnly>
                </span>
              </UButton>
            </div>
          </div>
        </div>
        <div class="name p-2 flex flex-col flex-1" v-if="showTitle">
          <div class="flex items-center gap-1">
            <span class="text-lg lg:text-2xl font-bold">{{ name }}</span>
            <VerifiedBadge :links="links" />
            <div v-if="bio" :class="[{ 'md:hidden': !tipGoalActive }]">
              <StreamerBio :bio="bio" />
            </div>
          </div>
          <!-- <span class="text-pale">Streamer name</span> -->
          <StreamerLinks
            class="mt-3"
            :links="links"
            :livePlatforms="livePlatforms"
          />
        </div>
      </div>

      <div v-if="tipGoalActive" class="tip-goal w-full md:max-w-[380px]">
        <TipGoal
          :path="streamerId"
          :tipGoal="tipGoal"
          :fiat="fiat"
          :xmrUnit="xmrUnit"
          class="w-full"
        />
      </div>
      <div v-else-if="bio" class="bio hidden md:block">
        <p class="text-pale text-sm max-w-[400px]">
          {{ bio }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.streamer-header {
  --logo-size: 180px;
  .banner {
    @apply w-full;
  }
  .options {
    @apply flex justify-between;
  }
  .logo-and-name {
    @apply flex gap-2;
  }
  .logo {
    margin-top: calc(var(--logo-size) / 2 * -1);
    @apply w-[var(--logo-size)] h-[var(--logo-size)];
  }

  @media only screen and (max-width: 760px) {
    --logo-size: 108px;
  }
}
</style>
