from typing import Any
from datetime import date

from pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator
from pydantic.alias_generators import to_camel

from api.constants import EditableSetting, ErrorMessage
from api.setting_rules import SETTING_VALUE_VALIDATORS


class ImmutableModel(BaseModel):
    model_config = ConfigDict(frozen=True)


class EmailIdsRequest(ImmutableModel):
    email_ids: list[str] = Field(min_length=1)


class SettingUpdateRequest(ImmutableModel):
    key: EditableSetting
    value: Any

    @model_validator(mode="after")
    def check_value_fits_key(self):
        try:
            SETTING_VALUE_VALIDATORS[self.key].validate_python(self.value)
        except ValidationError as error:
            message = ErrorMessage.INVALID_SETTING_VALUE.format(key=self.key.value)
            raise ValueError(message) from error
        return self


class CamelCaseResponse(ImmutableModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


class SpamEmailResponse(CamelCaseResponse):
    id: str
    sender_name: str
    sender_address: str
    subject: str
    preview: str
    days_left: int

class CurrentUserResponse(CamelCaseResponse):
    name: str
    avatar_url: str
    email: str

class ReminderResponse(CamelCaseResponse):
    emails: list[SpamEmailResponse]
    max_previews: int

class HistoryItemResponse(CamelCaseResponse):
    id: str
    sender_name: str
    sender_address: str
    subject: str
    preview: str
    action: str
    actioned_on: date
    days_until_permanent: int | None