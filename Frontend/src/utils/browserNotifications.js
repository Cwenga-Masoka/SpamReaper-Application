import { NOTIFICATION_API_NAME, NOTIFICATION_PERMISSION } from '../constants/reminders'

const isSupported = () => NOTIFICATION_API_NAME in window

export function getNotificationPermission() {
  return isSupported() ? Notification.permission : NOTIFICATION_PERMISSION.UNSUPPORTED
}

export async function requestNotificationPermission() {
  return isSupported()
    ? Notification.requestPermission()
    : NOTIFICATION_PERMISSION.UNSUPPORTED
}

export function showNotification(title, body, tag) {
  new Notification(title, { body, tag })
}