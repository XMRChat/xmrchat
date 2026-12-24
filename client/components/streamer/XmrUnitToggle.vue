<script lang="ts" setup>
import { XmrUnit } from "~/types/enums";

const model = defineModel<XmrUnit | undefined>();

const computedModel = computed({
  set: (v) => {
    model.value = v ? XmrUnit.MXMR : XmrUnit.XMR;
  },
  get: () => model.value === XmrUnit.MXMR,
});
</script>

<template>
  <div class="toggle flex items-center gap-1">
    <span class="text-xs">XMR</span>
    <UToggle
      v-model="computedModel"
      :ui="{ inactive: 'bg-primary', active: 'bg-primary' }"
    />
    <span class="text-xs">mXMR</span>
  </div>
</template>

<style scoped></style>
