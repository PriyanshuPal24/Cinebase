from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, or_
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
import models
from database import get_db
from schemas import FavoriteCreate, FavoriteResponse
from auth import CurrentUser

router = APIRouter()


@router.get("", response_model=list[FavoriteResponse])
async def get_favourites(
    current_user: CurrentUser, 
    db: Annotated[AsyncSession, Depends(get_db)]
):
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
    status_code=status.HTTP_201_CREATED,
)
async def add_favourite(
    favourite: FavoriteCreate, 
    current_user: CurrentUser, 
    db: Annotated[AsyncSession, Depends(get_db)]
):
    add_fav = models.Library(
        movie_id=favourite.movie_id,
        user_id=current_user.id,
    )
    db.add(add_fav)
    await db.commit()
    
    # Safely query relationship using selectinload to match response model fields
    result = await db.execute(
        select(models.Library)
        .where(models.Library.id == add_fav.id)
        .options(selectinload(models.Library.author))
    )
    return result.scalar_one()


@router.delete("/{identifier}", status_code=status.HTTP_204_NO_CONTENT)
async def remove_favourite(
    identifier: int, 
    current_user: CurrentUser, 
    db: Annotated[AsyncSession, Depends(get_db)]
):
    # This smart query checks if the input matches either the row primary key OR the movie content ID
    result = await db.execute(
        select(models.Library)
        .where(
            or_(
                models.Library.id == identifier,
                models.Library.movie_id == identifier
            ),
            models.Library.user_id == current_user.id
        )
    )
    favourite = result.scalars().first()
    
    if not favourite:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Favourite record not found or unauthorized",
        )
        
    await db.delete(favourite)
    await db.commit()
