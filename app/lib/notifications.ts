export async function requestNotificationPermission() {
  if (!("Notification" in window)) {
    console.log("Browser notifications are not supported.");
    return false;
  }

  if (Notification.permission === "granted") {
    return true;
  }

  if (Notification.permission === "denied") {
    return false;
  }

  const permission = await Notification.requestPermission();

  return permission === "granted";
}

export async function showBrowserNotification(
  title: string,
  message: string
) {
  const allowed = await requestNotificationPermission();

  if (!allowed) {
    return;
  }

  if ("serviceWorker" in navigator) {
    const registration =
      await navigator.serviceWorker.ready;

    await registration.showNotification(title, {
      body: message,
      icon: "/icon-192.png",
      badge: "/icon-192.png",
    });
  }
}