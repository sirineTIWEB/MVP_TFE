// [...path] — Route dynamique catch-all

// code récupéré sur ce blog : https://medium.com/@ameerezae/implementing-web-push-notifications-in-next-js-a-complete-guide-e21acd89492d

import webpush from 'web-push';

// VAPID = sécurité que les notifs viennent de moi
// explication(IA) : Quand votre serveur envoie une notification, il la signe avec la clé privée. Le serveur push de Google/Mozilla vérifie cette signature avec la clé publique. Si les deux correspondent → notification autorisée et envoyée. Sinon → rejetée.
webpush.setVapidDetails(
  'mailto:adrine@rine.ovh',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
  process.env.NEXT_PUBLIC_VAPID_PRIVATE_KEY,
);

let subscription: PushSubscription;

export async function POST(request) {
  const { pathname } = new URL(request.url);
  switch (pathname) {
    case '/api/web-push/subscription':
      return setSubscription(request);
    case '/api/web-push/send':
      return sendPush(request);
    default:
      return notFoundApi();
  }
}

async function setSubscription(request) {
  const body: { subscription: PushSubscription } = await request.json();
  subscription = body.subscription;
  return new Response(JSON.stringify({ message: 'Subscription set.' }), {});
}

async function sendPush(request) {
  const body = await request.json();
  const pushPayload = JSON.stringify(body);
  await webpush.sendNotification(subscription, pushPayload);
  return new Response(JSON.stringify({ message: 'Push sent.' }), {});
}

async function notFoundApi() {
  return new Response(JSON.stringify({ error: 'Invalid endpoint' }), {
    headers: { 'Content-Type': 'application/json' },
    status: 404,
  });
}