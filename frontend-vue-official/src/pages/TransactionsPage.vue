<script setup>
import { ref, onMounted } from "vue";
import TransactionList from "../components/TransactionList.vue";
import { loadTransactions } from "../utils/loadTransactions.js";

const transactions = ref([]);

onMounted(async () => {
  transactions.value = await loadTransactions();
});
</script>

<template>
  <section>
    <h2 class="mb-4 text-2xl font-extrabold">Transactions</h2>

    <TransactionList :transactions="transactions" />
  </section>
</template>