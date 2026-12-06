export async function loadTransactions() {
  const res = await fetch("/transactions.json");

  if (!res.ok) {
    throw new Error("Could not load transactions (status " + res.status + ")");
  }

  return await res.json();
}