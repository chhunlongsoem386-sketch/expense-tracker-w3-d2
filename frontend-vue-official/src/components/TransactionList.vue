<script setup>
import TransactionItem from "./TransactionItem.vue";
const emit = defineEmits(["delete"]);

defineProps({
  transactions: { type: Array, required: true },
});
</script>

<template>
  <section>
    <h2 class="mb-2 text-xl font-bold">Recent transactions</h2>

    <p v-if="transactions.length === 0">
      No transactions yet.
    </p>

    <ul v-else>
      <TransactionItem
        v-for="tx in transactions"
        :key="tx.id"
        :transaction="tx"
        :show-category="false"
        @delete="(id) => emit('delete', id)"
      />
    </ul>
  </section>
</template>