from contextlib import asynccontextmanager
import requests

from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from fastapi.exception_handlers import (
    http_exception_handler,
    request_validation_exception_handler,
)
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException

from database import Base, engine
from routers import users, api, library

from fastapi.middleware.cors import CORSMiddleware

@asynccontextmanager
async def lifespan(_app: FastAPI):
    # Startup
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    # Shutdown
    await engine.dispose()


app = FastAPI(lifespan=lifespan)

origins = [
    "http://localhost",
    "http://localhost:8000", # Standard FastAPI Port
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

app.include_router(users.router, prefix="/api/users", tags=["users"])
app.include_router(api.router, prefix="/api/movies", tags=["movies"])
app.include_router(library.router, prefix="/api/library", tags=["library"])

@app.exception_handler(StarletteHTTPException)
async def general_http_exception_handler(
    request: Request,
    exception: StarletteHTTPException,
):
    if request.url.path.startswith("/api"):
        return await http_exception_handler(request, exception)

    message = (
        exception.detail
        if exception.detail
        else "An error occurred. Please check your request and try again."
    )

    return JSONResponse(
        status_code=exception.status_code,
        content={
            "status_code": exception.status_code,
            "title": "Not Found" if exception.status_code == 404 else "Error",
            "message": message,
        }
    )


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(
    request: Request,
    exception: RequestValidationError,
):
    if request.url.path.startswith("/api"):
        return await request_validation_exception_handler(request, exception)

    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,  # HTTP 422
        content={
            "status_code": status.HTTP_422_UNPROCESSABLE_ENTITY,
            "title": "Validation Error",
            "message": "Invalid request. Please check your input and try again.", 
        }
    )