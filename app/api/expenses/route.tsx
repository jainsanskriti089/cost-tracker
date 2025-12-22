// app/api/expenses/route.ts

import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // server-side only
);

export async function GET() {
    // const { data: sessionData } = await supabase.auth.getSession()
    // console.log(sessionData.session)
    // if (!sessionData.session) return new Response('Unauthorized', { status: 401 });

    // const cookieStore = cookies();
    // const tokenCookie = (await cookieStore).get('sb-access-token'); // returns Cookie | undefined
    // const token = tokenCookie?.value;
    // if (!token) return new Response('Unauthorized', { status: 401 });


    const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .order('date', { ascending: false });

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ data });
}

export async function POST(req: Request) {
    const { amount, category, date, note } = await req.json();

    const { error } = await supabase
        .from('expenses')
        .insert([{ amount, category, date, note }]);

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ success: true });
}