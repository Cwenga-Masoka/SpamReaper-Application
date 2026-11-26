from fastapi import APIRouter, Depends

from api.constants import Route, Tag
from api.converters import to_reminder_response
from api.dependencies import LOGIN_REQUIRED, get_db_repo
from api.schemas import ReminderResponse
from notifications.reminders import (
    are_reminders_enabled,
    find_messages_due_for_reminder,
    get_max_previews,
)
from spam.retention import get_days_before_deletion
from storage.flagged_emails import FlaggedMessageRepository

router = APIRouter(tags=[Tag.REMINDERS], dependencies=LOGIN_REQUIRED)


@router.get(Route.REMINDERS, response_model=ReminderResponse)
def get_reminders(
    db: FlaggedMessageRepository = Depends(get_db_repo),
    days_before_deletion: int = Depends(get_days_before_deletion),
):
    """Returns the flagged emails that need a reminder today, for the browser notification."""
    due_messages = (
        find_messages_due_for_reminder(db.get_all_flagged_messages(), days_before_deletion)
        if are_reminders_enabled()
        else []
    )
    return to_reminder_response(due_messages, days_before_deletion, get_max_previews())