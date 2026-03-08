#run this file to test your db connection
from motor.motor_asyncio import AsyncIOMotorClient


# Connect to MongoDB
client = AsyncIOMotorClient("mongodb://localhost:27017/")

# Select the database
db = client["pet_adoption"]

# Select the collections
pets_collection = db["pets"]
shelters_collection = db["shelters"]

# Test connection
print("Connected to MongoDB:")