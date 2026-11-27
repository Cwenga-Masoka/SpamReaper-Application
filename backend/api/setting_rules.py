from types import MappingProxyType
from typing import Annotated, Final

from pydantic import Field, StrictBool, StrictInt, StringConstraints, TypeAdapter

from api.constants import EditableSetting

MIN_DAYS_BEFORE_DELETION: Final = 1
MAX_DAYS_BEFORE_DELETION: Final = 365
MIN_SCAN_INTERVAL_HOURS: Final = 1
MAX_SCAN_INTERVAL_HOURS: Final = 168
MIN_NOTIFICATION_PREVIEWS: Final = 1
MAX_NOTIFICATION_PREVIEWS: Final = 10

DaysBeforeDeletion = Annotated[
    StrictInt, Field(ge=MIN_DAYS_BEFORE_DELETION, le=MAX_DAYS_BEFORE_DELETION)
]
ScanIntervalHours = Annotated[
    StrictInt, Field(ge=MIN_SCAN_INTERVAL_HOURS, le=MAX_SCAN_INTERVAL_HOURS)
]
NotificationPreviews = Annotated[
    StrictInt, Field(ge=MIN_NOTIFICATION_PREVIEWS, le=MAX_NOTIFICATION_PREVIEWS)
]
Keyword = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1)]

SETTING_VALUE_VALIDATORS: Final = MappingProxyType({
    EditableSetting.DAYS_BEFORE_DELETION: TypeAdapter(DaysBeforeDeletion),
    EditableSetting.SCAN_INTERVAL_HOURS: TypeAdapter(ScanIntervalHours),
    EditableSetting.MAX_NOTIFICATION_PREVIEWS: TypeAdapter(NotificationPreviews),
    EditableSetting.SPAM_KEYWORDS: TypeAdapter(list[Keyword]),
    EditableSetting.AUTO_DELETE_ENABLED: TypeAdapter(StrictBool),
    EditableSetting.NOTIFICATION_ENABLED: TypeAdapter(StrictBool),
})