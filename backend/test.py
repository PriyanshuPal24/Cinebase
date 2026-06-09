import requests
api_key ="58d3afaf03e5bd24a593fe5675a3da0e"

movie_response = requests.get(f"https://api.themoviedb.org/3/movie/856?api_key={api_key}")
print(movie_response.status_code)
print(movie_response.text)