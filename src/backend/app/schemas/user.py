from pydantic import BaseModel


class ThemeUpdate(BaseModel):
    theme: str