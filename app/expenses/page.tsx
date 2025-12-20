// /expenses
async function getExpenses() {
  const res = await fetch('http://localhost:3000/api/expenses', {
    cache: 'no-store', // always fresh
  });

  if (!res.ok) {
    throw new Error('Failed to fetch expenses');
  }

  return res.json();
}

export default async function ExpensesPage() {
    const { data } = await getExpenses();
    return (
        <main style={{ padding: 20 }}>
            <h1>All Expenses</h1>
            <ul>
                {data.map((expense: any) => (
                    <li key={expense.id}>
                        ${expense.amount} — {expense.category} ({expense.date})
                    </li>
                ))}
            </ul>
        </main>
  );
}
