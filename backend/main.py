from typing import Annotated
import requests

from fastapi import FastAPI, Depends, status
from fastapi.exceptions import HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

import model
from database import Base, engine, get_db
from schemas import UserCreate, UserResponse, UserUpdate, MovieResponse, MovieAdd

from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

BASE_URL = 'https://api.themoviedb.org/3'
API_KEY = "58d3afaf03e5bd24a593fe5675a3da0e"

app = FastAPI()

origins = [
    "http://localhost",
    "http://localhost:8080",
    "http://localhost:5173", # Standard Vite React Port
    "http://localhost:3000", # Standard Create-React-App Port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Keeps it wide open for local debug routines
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 1. FIXED: Persistent Session Engine setup kiya taaki 2nd time connection reset na ho
tmdb_session = requests.Session()
tmdb_session.verify = False  # SSL warning bypass for corporate proxy
tmdb_session.headers.update({
    "accept": "application/json",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Connection": "keep-alive"  # Connection ko open aur reusable rakhega
})

@app.get("/api/movies/popular")
def get_popular_movies():
    url = f"{BASE_URL}/movie/popular"
    params = {"api_key": API_KEY, "language": "en-US", "page": 1}
    try:
        # 2. FIXED: requests.get ki jagah tmdb_session.get use kiya params ke saath
        response = tmdb_session.get(url, params=params, timeout=10)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=500, detail=f"TMDB Gateway Error: {str(e)}")


@app.get("/api/movies/top-rated")
def get_top_rated_movies():
    url = f"{BASE_URL}/movie/top_rated"
    params = {"api_key": API_KEY, "language": "en-US", "page": 1}
    try:
        response = tmdb_session.get(url, params=params, timeout=10)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=500, detail=f"TMDB Gateway Error: {str(e)}")


@app.get("/api/movies/{movie_id}")
def get_movie_detail(movie_id: int):
    url = f"{BASE_URL}/movie/{movie_id}"
    params = {"api_key": API_KEY, "language": "en-US"}
    try:
        response = tmdb_session.get(url, params=params, timeout=10)
        if response.status_code == 404:
            raise HTTPException(status_code=404, detail="Movie not found in TMDB dataset")
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=500, detail=f"TMDB Gateway Error: {str(e)}")




@app.post("/api/user", response_model = UserResponse, status_code = status.HTTP_201_CREATED)
def create_user(user: UserCreate, db: Annotated[Session, Depends(get_db)]):
    result = db.execute(
        select(model.User).where(model.User.username == user.username),
    )
    existing_user = result.scalars().first()
    if existing_user:
        raise HTTPException(
            status_code = status.HTTP_400_BAD_REQUEST,
            detail = "Username already exists",
        )
    result = db.execute(
        select(model.User).where(model.User.email == user.email),
    )
    existing_email = result.scalars().first()
    if existing_email:
        raise HTTPException(
            status_code = status.HTTP_400_BAD_REQUEST,
            detail = "Email already registered",
        )
    new_user = model.User(username=user.username, email=user.email, password=user.password)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


@app.get("/api/users", response_model = list[UserResponse])
def get_all_user(db: Annotated[Session, Depends(get_db)]):
    result = db.execute(select(model.User))
    user = result.scalars().all()
    return user


@app.get("/api/user/{user_id}", response_model=UserResponse)
def get_user(user_id: int, db: Annotated[Session, Depends(get_db)]):
    result = db.execute(
        select(model.User).where(model.User.id == user_id),
    )
    user = result.scalars().first()
    if user:
        return user
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")


@app.patch("/api/users/{user_id}", response_model=UserResponse)
def update_user(
    user_id: int,
    user_update: UserUpdate,
    db: Annotated[Session, Depends(get_db)],
):
    result = db.execute(select(model.User).where(model.User.id == user_id))
    user = result.scalars().first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    if user_update.username is not None and user_update.username != user.username:
        result = db.execute(
            select(model.User).where(model.User.username == user_update.username),
        )
        existing_user = result.scalars().first()
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already exists",
            )

    if user_update.email is not None and user_update.email != user.email:
        result = db.execute(
            select(model.User).where(model.User.email == user_update.email),
        )
        existing_email = result.scalars().first()
        if existing_email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered",
            )

    if user_update.username is not None:
        user.username = user_update.username
    if user_update.email is not None:
        user.email = user_update.email

    db.commit()
    db.refresh(user)
    return user


@app.delete("/api/users/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(user_id: int, db: Annotated[Session, Depends(get_db)]):
    result = db.execute(select(model.User).where(model.User.id == user_id))
    user = result.scalars().first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    db.delete(user)
    db.commit()


@app.post("/api/movie", response_model = MovieResponse, status_code = status.HTTP_202_ACCEPTED)
def add_movie(movie: MovieAdd, db: Annotated[Session, Depends(get_db)]):
    result = db.execute(
        select(model.Library).where(model.Library.movie_id == movie.movie_id),
    )
    existing_movie = result.scalars().first()
    if existing_movie:
        raise HTTPException(
            status_code = status.HTTP_400_BAD_REQUEST,
            detail = "Movie already Added",
        )
    new_movie = model.Library(rating = movie.rating)
    db.add(new_movie)
    db.commit()
    db.refresh(new_movie)

    return new_movie