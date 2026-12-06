<script setup>
import { formatMoney } from "../utils/money.js";

defineProps({
  transaction: { type: Object, required: true },
  showCategory: { type: Boolean, default: true },
});
</script>

<template>
  <li :class="transaction.amountCents > 10000 ? 'border-4 bg-yellow-100' : ''" class="mb-2 flex items-center justify-between gap-3 border-2 border-black bg-white px-4 py-3">
    <span class="flex-1 font-semibold">{{ transaction.note }}</span>

    <span v-if="showCategory" class="text-sm text-neutral-600">
      {{ transaction.category }}
    </span>

    <span
      class="font-bold"
      :class="transaction.type === 'income' ? 'text-green-700' : 'text-red-600'"
    >
      {{ transaction.type === "income" ? "+" : "-" }}{{ formatMoney(transaction.amountCents) }}
    </span>
  </li>
</template>