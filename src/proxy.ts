// code récupéré de la doc https://supabase.com/docs/guides/auth/server-side/creating-a-client?queryGroups=framework&framework=nextjs


// proxy = à chaque URL, on passe ici pour vérifier les cookies, étape de sécurité.

import { type NextRequest } from 'next/server'

import { updateSession } from '@/lib/supabase/proxy'
// ici ce n'est que déclencheur, la logique est dans updatesession : code minim

// permet de sécurisé la connexion par cookie, si vol de URL, cookie peut pas etre volé donc rediection vers login

export async function proxy(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  // permet de le déclencher dans les routes pertinentes
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}