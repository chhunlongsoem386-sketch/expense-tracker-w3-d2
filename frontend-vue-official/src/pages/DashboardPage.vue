<script setup>
import { ref, computed, onMounted } from "vue";
import SummaryCards from "../components/SummaryCards.vue";
import TransactionList from "../components/TransactionList.vue";
import { summarize } from "../utils/transactions.js";
import { loadTransactions } from "../utils/loadTransactions.js";

const transactions = ref([]);

onMounted(async () => {
  transactions.value = await loadTransactions();
});

const summary = computed(() => summarize(transactions.value));
const latestTransactions = computed(() => transactions.value.slice(-3));
</script>

<template>
  <section>
    <h2 class="mb-4 text-2xl font-extrabold">Dashboard</h2>

    <SummaryCards :summary="summary" />
    <TransactionList :transactions="latestTransactions" />
  </section>
</template>