// /login

'use client'

import { use, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('')
    
    const handleLogin = async () => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        });
        if (error) setMessage(error.message);
        else {
            setMessage(data.session ? 'Account created and logged in!' : 'Please check your email to confirm your account.')
        }
    };
    
    return (
        <div className="max-w-md mx-auto mt-20 p-4 border rounded">
            <h1 className="text-xl font-bold mb-4">Sign Up</h1>
            <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full p-2 mb-2 border rounded"
            />
            
            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full p-2 mb-2 border rounded"
            />
            <button
                onClick={handleLogin}
                className="w-full bg-blue-500 text-white p-2 rounded">
                    Create Account
            </button>
            {message && <p className="mt-2 text-sm">{message}</p>}
        </div>
    );
}