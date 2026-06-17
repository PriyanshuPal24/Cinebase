from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

import models
from database import get_db
from schemas import FavoriteCreate, FavoriteResponse

from auth import CurrentUser

router = APIRouter()

@router.get("", response_model=list[FavoriteResponse])
async def get_favourites( current_user: CurrentUser, db: Annotated[AsyncSession, Depends(get_db)]):
    
    result = await db.execute(
        select(models.Library)
        .where(models.Library.user_id == current_user.id)
        .options(selectinload(models.Library.author))
        .order_by(models.Library.date_added.desc()),
    )
    favourites = result.scalars().all()
    return favourites

@router.post(
    "",
    response_model=FavoriteResponse,
    status_code=status.HTTP_200_OK,
)
async def add_favourite(favourite: FavoriteCreate, current_user: CurrentUser, db: Annotated[AsyncSession, Depends(get_db)]):
    add_fav = models.Library(
        movie_id=favourite.movie_id,
        user_id=current_user.id,
    )
    db.add(add_fav)
    await db.commit()
    await db.refresh(add_fav, attribute_names=["author"])
    return add_fav

@router.delete("/{movie_id}", status_code=status.HTTP_204_NO_CONTENT)
async def remove_favourite(movie_id: int, current_user:CurrentUser, db: Annotated[AsyncSession, Depends(get_db)]):
    result = await db.execute(select(models.Library).where(models.Library.movie_id == movie_id))
    favourite = result.scalars().first()
    if not favourite:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Favourite not found",
        )
    
    if favourite.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to remove this favourite"
        )

    await db.delete(favourite)
    await db.commit()