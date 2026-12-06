<script setup>
import { ref, computed, onMounted } from "vue";
import SummaryCards from "./components/SummaryCards.vue";
import TransactionList from "./components/TransactionList.vue";
import { summarize, removeTransaction, addTransaction } from "./utils/transactions.js";
async function loadTransactions() {
  const res = await fetch("/transactions.json");

  if (!res.ok) {
    throw new Error("Could not load transactions (status " + res.status + ")");
  }

  return await res.json();
}
onMounted(async () => {
  try {
    transactions.value = await loadTransactions();
  } catch (error) {
    loadError.value = error.message;
  }
});
function handleDelete(id) {
  transactions.value = removeTransaction(transactions.value, id);
}
function handleAdd(data) {
    const tx = {
      id: Date.now(),
      note: data.note,
      category: data.category,
      type: "expense",
      amountCents: data.amountCents,
    };

    transactions.value = addTransaction(transactions.value, tx);
  }
import AddExpenseForm from "./components/AddExpenseForm.vue";
import CategoryFilter from "./components/CategoryFilter.vue";

const transactions = ref([]);
const loadError = ref("");

const summary = computed(() => summarize(transactions.value));
</script>

<template>
  <header class="bg-neutral-900 p-5 text-white">
    <h1 class="mb-1 text-2xl font-bold">Expense Tracker</h1>
    <p>Track where your money goes</p>
  </header>

  <main class="mx-auto max-w-3xl p-5">
    <p
      v-if="loadError"
      class="mb-4 border-2 border-black bg-red-100 p-3 font-semibold text-red-700"
    >
      {{ loadError }}
    </p>
    <SummaryCards :summary="summary" />
    <AddExpenseForm @add="handleAdd" />
    <TransactionList
      :transactions="transactions"
      @delete="handleDelete"
    />

    <CategoryFilter
      :categories="['Income', 'Food', 'Transport', 'Study']"
      @change="(c) => console.log(c)"
    />
  </main>
</template>