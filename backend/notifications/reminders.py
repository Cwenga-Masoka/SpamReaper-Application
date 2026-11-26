from typing import Final

from settings.config_manager import get_setting_or_default
from spam.retention import is_auto_delete_enabled, is_due_for_reminder

NOTIFICATION_ENABLED_KEY: Final = "notification_enabled"
MAX_NOTIFICATION_PREVIEWS_KEY: Final = "max_notification_previews"


def are_reminders_enabled() -> bool:
    """Reminders warn about auto-delete, so both settings must be on."""
    return get_setting_or_default(NOTIFICATION_ENABLED_KEY) and is_auto_delete_enabled()


def get_max_previews() -> int:
    return get_setting_or_default(MAX_NOTIFICATION_PREVIEWS_KEY)


def find_messages_due_for_reminder(messages: list[dict], days_before_deletion: int) -> list[dict]:
    """Picks the flagged messages that are due for a reminder today."""
    return [
        message for message in messages
        if is_due_for_reminder(message["days_old"], days_before_deletion)
    ]