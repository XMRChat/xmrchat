<script setup lang="ts">
import useVuelidate from "@vuelidate/core";

const props = defineProps<{
  streamerId: string;
  name: string;
  reservedNames?: string[] | null;
}>();

const emit = defineEmits<{
  updated: [];
}>();

const { axios } = useApp();
const toast = useToast();
const { required, minLength, maxLength, alphanumericSpaces, notMemberName } =
  useValidations();

const state = reactive({
  name: props.name,
  loading: false,
  errorMessage: undefined as string | undefined,
});

const v = useVuelidate(
  {
    name: {
      required,
      minLength: minLength(2),
      maxLength: maxLength(40),
      alphanumericSpaces,
      notMemberName: notMemberName(
        computed(() => props.reservedNames || []),
        "This name is already reserved.",
      ),
    },
  },
  state,
);

const { getValidationAttrs } = useValidations(v);

// Can we try better way for updating the name?
watch(
  () => props.name,
  (name) => {
    state.name = name;
  },
);

const handleSubmit = async () => {
  const valid = await v.value.$validate();
  if (!valid) return;

  const name = state.name.trim();
  if (!name || name === props.name) return;

  state.errorMessage = undefined;
  try {
    state.loading = true;
    await axios.put(`/patrons/${props.streamerId}/name`, { name });
    toast.add({ description: "Patron name updated.", color: "green" });
    emit("updated");
  } catch (error) {
    state.errorMessage = getErrorMessage(error);
  } finally {
    state.loading = false;
  }
};
</script>

<template>
  <GeneralForm @submit="handleSubmit">
    <div class="grid gap-6">
      <UFormGroup
        size="lg"
        label="Patron name"
        :error="getValidationAttrs('name').error"
        name="patronName"
        help="Only letters, numbers and spaces. This name stays reserved for you while your membership is active and for 30 days after it expires."
      >
        <UInput v-model="state.name" @blur="getValidationAttrs('name').onBlur" />
      </UFormGroup>

      <UAlert
        v-if="state.errorMessage"
        color="red"
        :description="state.errorMessage"
        title="Failed to update name"
      />

      <UButton
        size="lg"
        type="submit"
        :loading="state.loading"
        :disabled="!state.name?.trim() || state.name.trim() === name"
        class="w-fit"
      >
        Update name
      </UButton>
    </div>
  </GeneralForm>
</template>
