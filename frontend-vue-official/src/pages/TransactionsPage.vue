<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

import CategoryFilter from "../components/CategoryFilter.vue";
import TransactionList from "../components/TransactionList.vue";
import { loadTransactions } from "../utils/loadTransactions.js";
import { filterByCategory, removeTransaction } from "../utils/transactions.js";

const route = useRoute();
const router = useRouter();

const transactions = ref([]);

onMounted(async () => {
  transactions.value = await loadTransactions();
});

const selected = computed(() => route.query.category || "All");

const categories = computed(() =>
  [...new Set(transactions.value.map((tx) => tx.category))]
);

const visible = computed(() =>
  selected.value === "All"
    ? transactions.value
    : filterByCategory(transactions.value, selected.value)
);

function changeCategory(category) {
  router.push({
    query: category === "All" ? {} : { category: category },
  });
}

function handleDelete(id) {
  transactions.value = removeTransaction(transactions.value, id);
}

</script>

<template>
  <section>
    <h2 class="mb-4 text-2xl font-extrabold">Transactions</h2>

    <CategoryFilter
      :categories="categories"
      :selected="selected"
      @change="changeCategory"
    />

    <TransactionList
    :transactions="visible"
    @delete="handleDelete"
  />
  </section>
</template>