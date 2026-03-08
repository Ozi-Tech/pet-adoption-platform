from beanie import init_beanie
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from routes import *
from models import *
from motor.motor_asyncio import AsyncIOMotorClient
from fastapi.middleware.cors import CORSMiddleware
import pprint

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite's default dev server URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# This function is used for setup during the app startup
async def startup():
    client = AsyncIOMotorClient("mongodb://localhost:27017/")
    db = client["pet_adoption"]
    # Initialize Beanie with your database and models
    await init_beanie(db, document_models=[Pet, Shelter])
    print('Database connected')

# This function is used for cleanup during app shutdown
async def shutdown():
    pass

# Register startup and shutdown events
app.add_event_handler("startup", startup)
app.add_event_handler("shutdown", shutdown)

# Include your router here
app.include_router(router)

printer = pprint.PrettyPrinter()
