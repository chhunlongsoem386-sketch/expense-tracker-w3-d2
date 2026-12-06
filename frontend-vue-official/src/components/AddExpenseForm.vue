<script setup>
import { ref } from "vue";

const emit = defineEmits(["add"]);

const note = ref("");
const category = ref("");
const amount = ref("");
const validationMessage = ref("");

function submitExpense() {
  const trimmedNote = note.value.trim();
  const parsedAmount = Number(amount.value);

  if (!trimmedNote) {
    validationMessage.value = "Please enter a note.";
    return;
  }

  if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    validationMessage.value = "Please enter an amount greater than zero.";
    return;
  }

  const amountCents = Math.round(parsedAmount * 100);

  if (!Number.isSafeInteger(amountCents) || amountCents <= 0) {
    validationMessage.value = "Please enter a valid amount greater than zero.";
    return;
  }

  emit("add", {
    note: trimmedNote,
    category: category.value,
    amountCents,
  });

  note.value = "";
  category.value = "";
  amount.value = "";
  validationMessage.value = "";
}
</script>

<template>
  <form
  novalidate
    class="flex flex-col gap-4 border-2 border-black bg-white p-4 shadow-[4px_4px_0_#000]"
    @submit.prevent="submitExpense"
  >
    <h2 class="text-xl font-bold">Add expense</h2>

    <label class="flex flex-col gap-1 font-medium">
      Note
      <input
        v-model="note"
        class="border-2 border-black px-3 py-2"
        type="text"
        required
        placeholder="What was this for?"
      />
    </label>

    <label class="flex flex-col gap-1 font-medium">
      Category
      <input
        v-model="category"
        class="border-2 border-black px-3 py-2"
        type="text"
        placeholder="e.g. Food"
      />
    </label>

    <label class="flex flex-col gap-1 font-medium">
      Amount
      <input
        v-model="amount"
        class="border-2 border-black px-3 py-2"
        type="number"
        min="0.01"
        step="0.01"
        required
        placeholder="0.00"
      />
    </label>

    <p v-if="validationMessage" class="text-sm font-semibold text-red-600" role="alert">
      {{ validationMessage }}
    </p>

    <button
      class="border-2 border-black bg-black px-4 py-2 font-bold text-white hover:bg-neutral-800"
      type="submit"
    >
      Add expense
    </button>
  </form>
</template>
