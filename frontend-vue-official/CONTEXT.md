
# Expense Tracker — Context Pack

## 1. Component Tree

App.vue
  owns: transactions

├── SummaryCards
│   prop: summary
│
├── TransactionList
│   prop: transactions
│   emits: delete (planned)
│   └── TransactionItem
│       prop: transaction
│       emits: delete (planned)
│
└── AddExpenseForm
    no props
    emits: add

## 2. Component Contract

Component: AddExpenseForm

Props:
- None

Events:
- add

Payload:
{
  note: string,
  category: string,
  amountCents: number
}

Rules:
- amountCents must be a whole number of cents.
- amountCents must be greater than 0.
- note must not be empty.
- The form clears after a successful add.

## 3. Project Rules

- Project: Expense Tracker
- Framework: Vue 3 + Vite
- Style: Composition API with <script setup>
- Language: Plain JavaScript
- CSS: Tailwind CSS v4
- No additional libraries.
- Money must use whole cents (integers), never decimals.
- Do not use Vue 2 syntax or Options API.
