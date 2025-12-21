'use client'; // easiest fix: make this a client component
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function ExpensesPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [expenses, setExpenses] = useState([]);

  //protects /expenses
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session){
        router.push('/login')
      } else {
        setLoading(false)
      }
    })
  }, [router])

  useEffect(() => {
    fetch('/api/expenses')
      .then(res => res.json())
      .then(result => {
        console.log('API result:', result)
        setExpenses(result.data || [])
      })
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading){
    return <p>Loading...</p>
  }
  return (
    <div>
      <button onClick={handleLogout}>Logout</button>

      <h1>Expenses</h1>
      {expenses.map((e: any) => (
        <div key={e.id}>{e.category}: ${e.amount}</div>
      ))}
    </div>
  );
}
