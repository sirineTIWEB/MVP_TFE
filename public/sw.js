// code récupéré de ce blog : https://medium.com/@ameerezae/implementing-web-push-notifications-in-next-js-a-complete-guide-e21acd89492d


// role : Recevoir des notifications push quand l'app est fermée, intercepter les requêtes réseau, mettre en cache des ressources pour fonctionner hors-ligne. Pour votre TFE, on l'utilise uniquement pour les notifications.

self.addEventListener('push', function (event) {
  if (!event.data) {
    return;
  }

  const payload = event.data.json();
  const { body, icon, image, badge, url, title } = payload;
  const notificationTitle = title ?? 'Hi';
  const notificationOptions = {
    body,
    icon,
    image,
    data: {
      url,
    },
    badge,
  };


  event.waitUntil(
    self.registration.showNotification(notificationTitle, notificationOptions)
      .then(() => {
          sendDeliveryReportAction();
       }),

      //  explication : showNotification() retourne une Promise — une opération asynchrone qui se termine dans le futur. waitUntil() accepte cette Promise et maintient le SW actif jusqu'à sa résolution. C'est le même principe que await dans votre code React.
  );
});

const sendDeliveryReportAction = () => {
  console.log('Web push delivered.');
};