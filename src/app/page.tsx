//https://github.com/ameerezae/web-push-nextjs/blob/main/app/page.tsx

"use client";
import { useEffect, useState } from 'react';
import {
  checkPermissionStateAndAct,
  notificationUnsupported,
  registerAndSubscribe,
  sendWebPush,
} from './Push';

export default function Home() {
  const [unsupported, setUnsupported] = useState<boolean>(false);
  const [subscription, setSubscription] = useState<PushSubscription | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  
  useEffect(() => {
    const isUnsupported = notificationUnsupported();
    setUnsupported(isUnsupported);
    if (isUnsupported) {
      return;
    }
    checkPermissionStateAndAct(setSubscription);
  }, []);

  return (
    <main>

      <button
        disabled={unsupported}
        onClick={() => registerAndSubscribe(setSubscription)}>
        {unsupported
          ? 'Notification Unsupported'
          : subscription
            ? 'Notification allowed'
            : 'Allow notification'}
      </button>

      <code>
        {subscription
          ? JSON.stringify(subscription?.toJSON(), undefined, 2)
          : 'There is no subscription'}
      </code>

      {subscription ? (
        <>
          <input
            placeholder={'Type push message ...'}
            value={message ?? ''}
            onChange={e => setMessage(e.target.value)}
          />
          <button onClick={() => sendWebPush(message)}>Test Web Push</button>
        </>
      ) : null}

    </main>
  );
}