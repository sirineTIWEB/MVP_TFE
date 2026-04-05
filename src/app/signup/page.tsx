'use client'

import { createClient } from '@/lib/supabase/client'

export default function SignUpPage() {
  const supabase = createClient() // connexion à spabase

  async function handleSignUp(e: React.FormEvent<HTMLFormElement>) {
    // syntaxe typescript pour éviter les erreurs de types dans le code

    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const { data, error } = await supabase.auth.signUp({
      // récupération des données du formulaire et envoi à supabase pour créer un compte
      // à ce niveau là, la conformation par supabase se fait

      email: formData.get('email') as string,
      // "as string" est une protection typescript pour recup la bonne valeur

      password: formData.get('password') as string,
      options: {
        emailRedirectTo: 'http://localhost:3000',
      },
    })
    // console.log(data, error)
  }

  return (
    <form onSubmit={handleSignUp}>
      <input name="email" type="email" />
      <input name="password" type="password" />
      <button type="submit">S'inscrire</button>
    </form>
  )
}