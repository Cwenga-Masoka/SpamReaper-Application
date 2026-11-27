from email.errors import HeaderParseError
from email.header import decode_header, make_header
from email.utils import parseaddr

from api.schemas import CurrentUserResponse, SpamEmailResponse, ReminderResponse, HistoryItemResponse
from auth.constants import PROFILE_EMAIL_KEY, PROFILE_NAME_KEY, PROFILE_PICTURE_KEY
from spam.retention import calculate_days_left

NO_AVATAR_URL = ""

def _decode_header_text(text: str) -> str:
    try:
        return str(make_header(decode_header(text)))
    except (LookupError, UnicodeError, HeaderParseError):
        return text


def split_sender(raw_sender: str) -> tuple[str, str]:
    name, address = parseaddr(raw_sender)
    display_name = _decode_header_text(name) or address or raw_sender
    return display_name, address or raw_sender


def _to_email_fields(message: dict) -> dict:
    sender_name, sender_address = split_sender(message["sender"])
    return {
        "id": message["sms_id"],
        "sender_name": sender_name,
        "sender_address": sender_address,
        "subject": _decode_header_text(message["subject"] or ""),
        "preview": message["preview"] or "",
    }


def to_spam_email_response(message: dict, days_before_deletion: int) -> SpamEmailResponse:
    return SpamEmailResponse(
        **_to_email_fields(message),
        days_left=calculate_days_left(message["days_old"], days_before_deletion),
    )


def to_history_item_response(record: dict) -> HistoryItemResponse:
    return HistoryItemResponse(
        **_to_email_fields(record),
        action=record["action"],
        actioned_on=record["actioned_on"],
        days_until_permanent=record["days_until_permanent"],
    )

def to_current_user_response(profile: dict) -> CurrentUserResponse:
    email = profile[PROFILE_EMAIL_KEY]
    return CurrentUserResponse(
        name=profile.get(PROFILE_NAME_KEY) or email,
        avatar_url=profile.get(PROFILE_PICTURE_KEY, NO_AVATAR_URL),
        email=email,
    )

def to_reminder_response(
    messages: list[dict],
    days_before_deletion: int,
    max_previews: int,
) -> ReminderResponse:
    return ReminderResponse(
        emails=[to_spam_email_response(message, days_before_deletion) for message in messages],
        max_previews=max_previews,
    )