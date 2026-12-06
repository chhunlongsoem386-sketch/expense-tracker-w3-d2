<template>
  <header class="bg-neutral-900 text-white">
    <nav class="mx-auto flex max-w-3xl flex-wrap items-center gap-4 p-5">
      <h1 class="mr-auto text-xl font-extrabold">Expense Tracker</h1>

      <RouterLink to="/" class="font-semibold hover:underline">
        Dashboard
      </RouterLink>

      <RouterLink to="/transactions" class="font-semibold hover:underline">
        Transactions
      </RouterLink>

      <RouterLink to="/transactions/new" class="font-semibold hover:underline">
        Add
      </RouterLink>
    </nav>
  </header>

  <main class="mx-auto max-w-3xl p-5">
    <RouterView />
  </main>
</template>