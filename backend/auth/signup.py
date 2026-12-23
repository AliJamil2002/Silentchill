from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from schemas.signschema import UserCreate, UserOut
from database.model  import User
from database.database import get_db
from auth.security import get_user_by_email, password_hash

router = APIRouter(tags=["auth"])


@router.post("/signup", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def signup(user_in: UserCreate, db: Annotated[Session, Depends(get_db)]):
    if get_user_by_email(db, user_in.email):
        raise HTTPException(status_code=400, detail="Email already registered")

    user = User(
        full_name=user_in.full_name.strip(),
        email=user_in.email.lower(),
        hashed_password=password_hash.hash(user_in.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user