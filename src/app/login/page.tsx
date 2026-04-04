'use client'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
    const supabase = createClient()

    async function handleSignIn(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const { data, error } = await supabase.auth.signInWithPassword({
            email: formData.get('email') as string,
            password: formData.get('password') as string,
        })
        if (error) {
            console.log(error)
            return
        }

        window.location.href = '/'
    }

    return (
        <form onSubmit={handleSignIn}>
            <input name="email" type="email" />
            <input name="password" type="password" />
            <button type="submit">Se connecter</button>
        </form>
    )
}