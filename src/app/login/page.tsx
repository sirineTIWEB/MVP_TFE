'use client'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
    const supabase = createClient()

    async function handleSignIn(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const { data, error } = await supabase.auth.signInWithPassword({
            // envoie des données à supabase

            email: formData.get('email') as string,
            password: formData.get('password') as string,
            
            // comparaison des données avec celles de la base de données, si elles sont correctes, l'utilisateur est connecté
        })
        if (error) {
            console.log(error)
            return

            // !!!! REACTION A CODER POUR QUE L'USER SACHE !!!!
        }

        window.location.href = '/'
        // redirection par la recharge entière pour relire les cookies et afficher le bon état de connexion dans le header
    }

    return (
        <form onSubmit={handleSignIn}>
            <input name="email" type="email" />
            <input name="password" type="password" />
            <button type="submit">Se connecter</button>
        </form>
    )
}