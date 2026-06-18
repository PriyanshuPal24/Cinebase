import requests
from fastapi import APIRouter, HTTPException, status
from schemas import MovieResponse

BASE_URL = 'https://api.themoviedb.org/3'
API_KEY = "58d3afaf03e5bd24a593fe5675a3da0e"
access_token = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1OGQzYWZhZjAzZTViZDI0YTU5M2ZlNTY3NWEzZGEwZSIsIm5iZiI6MTc4MDkxNDE3MS41ODksInN1YiI6IjZhMjY5N2ZiOWRiYWZiMmE1Y2I0Y2MzMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.klzbspwmnfnPqvbSzD9H-0udtq3UIXTeKnixTFRjQvI"

router = APIRouter()

@router.get("/popular", response_model=MovieResponse, status_code=status.HTTP_200_OK)
def get_popular_movies():
    url = f"{BASE_URL}/movie/popular"
    headers = {
        "accept": "application/json",
        "Authorization": f"Bearer {access_token}",
    }
    
    try:
        response = requests.get(url, headers=headers)
        return response.json()
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))

@router.get("/top-rated", response_model=MovieResponse, status_code=status.HTTP_200_OK)
def get_top_rated_movies():
    url = f"{BASE_URL}/movie/top_rated"
    headers = {
        "accept": "application/json",
        "Authorization": f"Bearer {access_token}",
    }
    try:
        response = requests.get(url, headers=headers)
        return response.json()
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))
    
@router.get("/search", response_model=MovieResponse, status_code=status.HTTP_200_OK)
def search_movies(query:str):
    url = f"{BASE_URL}/search/movie"
    headers = {
        "accept": "application/json",
        "Authorization": f"Bearer {access_token}",
    }
    params = {
        "query": f"{query}"
    }
    try:
        response = requests.get(url, headers=headers, params=params)
        return response.json()
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))
    
@router.get("/{movie_id}", status_code=status.HTTP_200_OK)
def movie_details(movie_id:int):
    url = f"{BASE_URL}/movie/{movie_id}"
    headers = {
        "accept": "application/json",
        "Authorization": f"Bearer {access_token}",
    }
    
    try:
        response = requests.get(url, headers=headers)
        return response.json()
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))
    
