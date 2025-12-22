'use client'

import { useState } from 'react'

export default function AddExpenseForm({ onAdd }: { onAdd: (e: any) => void}) {
    const [amount, setAmount] = useState('')
      const [category, setCategory] = useState('')
      const [notes, setNotes] = useState('')
      const [error, setError] = useState('')
      const [date, setDate] = useState('')

      const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
    
        const res = await fetch('/api/expenses', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json'},
          body: JSON.stringify({
            amount: Number(amount),
            category,
            date,
            notes
          }),
        })
    
        const result = await res.json()
    
        if (!res.ok) {
          setError(result.error)
          return
        }
    
        onAdd(result.data[0])
        setAmount('')
        setDate('')
        setCategory('')
        setNotes('')
      }

      return (
        <form
            onSubmit={handleSubmit}
            className='mb-6 p-4 border rounded max-w-md'
        >
            <h2 className="font-semibold mb-2">Add Expense</h2>

            <input
                type="date"
                placeholder='Enter the date.'
                className='w-full border p-2 mb-2'
                value={date}
                onChange={(e) => setDate(e.target.value)}
            />

            <input
                type="number"
                placeholder='Enter the amount.'
                className='w-full border p-2 mb-2'
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <input
                type="text"
                placeholder='Enter the category.'
                className='w-full border p-2 mb-2'
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            />

            <input
                type="text"
                placeholder='Enter any notes (optional)'
                className='w-full border p-2 mb-2'
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
            />

            <button className="bg-black text-white px-4 py-2 rounded">
                Add Expense
            </button>

            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </form>
      )
}