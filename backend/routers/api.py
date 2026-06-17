import requests
from fastapi import APIRouter, Depends, HTTPException, status

BASE_URL = 'https://api.themoviedb.org/3'
API_KEY = "58d3afaf03e5bd24a593fe5675a3da0e"

router = APIRouter()

@router.get("/popular")
def get_popular_movies():
    url = f"{BASE_URL}/movie/popular"
    headers = {
        "accept": "application/json",
        "Authorization": "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1OGQzYWZhZjAzZTViZDI0YTU5M2ZlNTY3NWEzZGEwZSIsIm5iZiI6MTc4MDkxNDE3MS41ODksInN1YiI6IjZhMjY5N2ZiOWRiYWZiMmE1Y2I0Y2MzMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.klzbspwmnfnPqvbSzD9H-0udtq3UIXTeKnixTFRjQvI",
        "Connection": "close",
    }
    
    try:
        response = requests.get(url, headers=headers)
        return response.json()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/top-rated")
def get_top_rated_movies():
    url = f"{BASE_URL}/movie/top_rated"
    headers = {
        "accept": "application/json",
        "Authorization": "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1OGQzYWZhZjAzZTViZDI0YTU5M2ZlNTY3NWEzZGEwZSIsIm5iZiI6MTc4MDkxNDE3MS41ODksInN1YiI6IjZhMjY5N2ZiOWRiYWZiMmE1Y2I0Y2MzMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.klzbspwmnfnPqvbSzD9H-0udtq3UIXTeKnixTFRjQvI",
        "Connection": "close",
    }
    try:
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        return response.json()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@router.get("/search")
def search_movies():
    url = f"{BASE_URL}/search/movie"
    headers = {
        "accept": "application/json",
        "Authorization": "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1OGQzYWZhZjAzZTViZDI0YTU5M2ZlNTY3NWEzZGEwZSIsIm5iZiI6MTc4MDkxNDE3MS41ODksInN1YiI6IjZhMjY5N2ZiOWRiYWZiMmE1Y2I0Y2MzMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.klzbspwmnfnPqvbSzD9H-0udtq3UIXTeKnixTFRjQvI",
        "Connection": "close",
    }
    try:
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        return response.json()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))