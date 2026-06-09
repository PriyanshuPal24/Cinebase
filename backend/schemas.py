from datetime import datetime
from pydantic import BaseModel, ConfigDict, EmailStr, Field

class UserBase(BaseModel):
    username: str = Field(min_length=1, max_length=50)
    email: EmailStr = Field(max_length=120)
    password: str = Field(max_length=120)


class UserCreate(UserBase):
    pass


class UserResponse(UserBase):
    model_config = ConfigDict(from_attributes=True)

    id: int

class UserUpdate(UserBase):
    username: str | None = Field(default=None, min_length=1, max_length=50)
    email: EmailStr | None = Field(default=None, max_length=120)

class MovieBase(BaseModel):
    rating: int = 0

class MovieAdd(MovieBase):
    pass

class MovieResponse(MovieBase):
    model_config = ConfigDict(from_attributes=True)

    movie_id: int
    movie_name:str = Field(min_length=1, max_length=50)
    user_id: int
    date_posted: datetime
    author: UserResponse

class MoiveUpdate(MovieBase):
    rating: int