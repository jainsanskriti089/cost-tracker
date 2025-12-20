'use client'; // easiest fix: make this a client component
import { useEffect, useState } from 'react';

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetch('/api/expenses')
      .then(res => res.json())
      .then(data => setExpenses(data.data));
  }, []);

  return (
    <div>
      <h1>Expenses</h1>
      {expenses.map((e: any) => (
        <div key={e.id}>{e.category}: ${e.amount}</div>
      ))}
    </div>
  );
}
