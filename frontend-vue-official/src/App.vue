<script setup>
import { ref, computed } from "vue";
import SummaryCards from "./components/SummaryCards.vue";
import TransactionList from "./components/TransactionList.vue";
import { summarize, removeTransaction } from "./utils/transactions.js";
function handleDelete(id) {
  transactions.value = removeTransaction(transactions.value, id);
}
import AddExpenseForm from "./components/AddExpenseForm.vue";
import CategoryFilter from "./components/CategoryFilter.vue";

const transactions = ref([
  { id: 1, note: "Salary", category: "Income", type: "income", amountCents: 30000 },
  { id: 2, note: "Lunch", category: "Food", type: "expense", amountCents: 450 },
  { id: 3, note: "Bus", category: "Transport", type: "expense", amountCents: 150 },
  { id: 4, note: "Notebook", category: "Study", type: "expense", amountCents: 300 },
]);

const summary = computed(() => summarize(transactions.value));
</script>

<template>
  <header class="bg-neutral-900 p-5 text-white">
    <h1 class="mb-1 text-2xl font-bold">Expense Tracker</h1>
    <p>Track where your money goes</p>
  </header>

  <main class="mx-auto max-w-3xl p-5">
    <SummaryCards :summary="summary" />
    <AddExpenseForm @add="(data) => console.log(data)" />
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