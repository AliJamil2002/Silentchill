from datetime import timedelta
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from schemas.signschema import SignInRequest, Token, UserOut
from database.model import User
from database.database import get_db

from auth.security import (
    ACCESS_TOKEN_EXPIRE_MINUTES,
    REMEMBER_ME_EXPIRE_DAYS,
    authenticate_user,
    create_access_token,
    get_current_active_user,
)

router = APIRouter(tags=["auth"])


@router.post("/signin", response_model=Token)
def signin(
    body: SignInRequest,
    db: Annotated[Session, Depends(get_db)],
):
    user = authenticate_user(db, body.email, body.password)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
        )

    if user.disabled:
        raise HTTPException(status_code=400, detail="Inactive user")

    expires = (
        timedelta(days=REMEMBER_ME_EXPIRE_DAYS)
        if body.remember_me
        else timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )

    token = create_access_token(
        {"sub": str(user.id)},
        expires_delta=expires,
    )

    return Token(access_token=token, user=user)


@router.get("/users/me", response_model=UserOut)
def read_users_me(
    current_user: Annotated[User, Depends(get_current_active_user)],
):
    return current_user