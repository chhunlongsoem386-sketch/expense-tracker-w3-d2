<script setup>
const props = defineProps({
    categories: {
    type: Array,
    required: true,
    validator: (value) =>
      Array.isArray(value) &&
      value.every((category) => typeof category === "string"),
  },
});

const emit = defineEmits(["change"]);

function emitSelection(event) {
  emit("change", event.target.value);
}
</script>

<template>
  <label class="flex flex-col gap-1 font-medium">
    Category
    <select
      class="border-2 border-black bg-white px-3 py-2"
      value="All"
      @change="emitSelection"
    >
      <option value="All">All</option>
      <option v-for="category in props.categories" :key="category" :value="category">
        {{ category }}
      </option>
    </select>
  </label>
</template>
