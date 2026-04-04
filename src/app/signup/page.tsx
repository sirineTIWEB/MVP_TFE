'use client'
import { createClient } from '@/lib/supabase/client'

export default function SignUpPage() {
  const supabase = createClient()

  async function handleSignUp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const { data, error } = await supabase.auth.signUp({
      email: formData.get('email') as string,
      password: formData.get('password') as string,
      options: {
        emailRedirectTo: 'http://localhost:3000',
      },
    })
    console.log(data, error)
  }

  return (
    <form onSubmit={handleSignUp}>
      <input name="email" type="email" />
      <input name="password" type="password" />
      <button type="submit">S'inscrire</button>
    </form>
  )
}