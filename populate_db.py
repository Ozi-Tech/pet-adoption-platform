from motor.motor_asyncio import AsyncIOMotorClient
import random
import asyncio


async def populate_database():
    # Connect to MongoDB
    client = AsyncIOMotorClient("mongodb://localhost:27017/")
    db = client["pet_adoption"]
    pets_collection = db["pets"]
    shelters_collection = db["shelters"]

    # Create 5 Shelters
    shelters = [
        {"name": "Paw Haven", "location": "Toronto", "phone": "123-456-7890", "email": "toronto@pawshelter.com"},
        {"name": "Furry Friends Rescue", "location": "Vancouver", "phone": "321-654-0987", "email": "vancouver@furryrescue.com"},
        {"name": "Safe Paws", "location": "Ottawa", "phone": "987-654-3210", "email": "ottawa@safepaws.com"},
        {"name": "Furry Tales", "location": "Kingston", "phone":"613-111-1212", "email": "kingston@furrytales.com"}
    ]

    # Insert Shelters into Database and retrieve their ObjectIds
    inserted_shelters = await shelters_collection.insert_many(shelters)
    shelter_ids = inserted_shelters.inserted_ids  # List of ObjectIds for each shelter

    # List of Pets to Insert
    pets = [
        {"name": "Milo", "species": "Dog", "breed": "Labrador Retriever", "age": 3, "gender": "Male", "status": "Available", "description": "Friendly and playful, loves belly rubs."},
        {"name": "Whiskers", "species": "Cat", "breed": "Siamese", "age": 2, "gender": "Female", "status": "Pending", "description": "Loves to climb and nap in sunny spots."},
        {"name": "Peanut", "species": "Hamster", "breed": "Syrian Hamster", "age": 1, "gender": "Male", "status": "Available", "description": "A tiny fluffball that never stops running."},
        {"name": "Rocky", "species": "Dog", "breed": "German Shepherd", "age": 4, "gender": "Male", "status": "Adopted", "description": "Very loyal and protective, enjoys long walks."},
        {"name": "Cleo", "species": "Cat", "breed": "Persian", "age": 5, "gender": "Female", "status": "Available", "description": "Fluffy and elegant, enjoys being pampered."},
        {"name": "Bubbles", "species": "Rabbit", "breed": "Holland Lop", "age": 3, "gender": "Female", "status": "Available", "description": "Loves carrots and hopping around."},
        {"name": "Shadow", "species": "Dog", "breed": "Siberian Husky", "age": 6, "gender": "Male", "status": "Pending", "description": "Energetic and talkative, loves the snow."},
        {"name": "Oreo", "species": "Cat", "breed": "Maine Coon", "age": 7, "gender": "Male", "status": "Available", "description": "Large and fluffy, a gentle giant."},
        {"name": "Snickers", "species": "Guinea Pig", "breed": "Abyssinian", "age": 2, "gender": "Female", "status": "Available", "description": "Chirpy little cutie, loves snacks."},
        {"name": "Max", "species": "Dog", "breed": "Golden Retriever", "age": 4, "gender": "Male", "status": "Available", "description": "Loves everyone, great with kids."},
        {"name": "Mittens", "species": "Cat", "breed": "Ragdoll", "age": 3, "gender": "Female", "status": "Available", "description": "Soft and affectionate, loves cuddles."},
        {"name": "Hopper", "species": "Rabbit", "breed": "Dutch Rabbit", "age": 2, "gender": "Male", "status": "Available", "description": "Always on the move, super curious."},
        {"name": "Buddy", "species": "Dog", "breed": "Beagle", "age": 5, "gender": "Male", "status": "Pending", "description": "Nose always to the ground, loves walks."},
        {"name": "Luna", "species": "Cat", "breed": "Bengal", "age": 3, "gender": "Female", "status": "Adopted", "description": "Super active and loves to climb."},
        {"name": "Rusty", "species": "Dog", "breed": "Dachshund", "age": 6, "gender": "Male", "status": "Available", "description": "Small but fearless, always exploring."},
        {"name": "Snowball", "species": "Rabbit", "breed": "Mini Rex", "age": 3, "gender": "Female", "status": "Available", "description": "Pure white fluffball, very affectionate."},
        {"name": "Patches", "species": "Guinea Pig", "breed": "Teddy", "age": 2, "gender": "Male", "status": "Available", "description": "Loves burrowing in hay and squeaking."},
        {"name": "Zeus", "species": "Dog", "breed": "Great Dane", "age": 4, "gender": "Male", "status": "Available", "description": "A gentle giant, loves lounging around."},
        {"name": "Bella", "species": "Cat", "breed": "Sphynx", "age": 4, "gender": "Female", "status": "Pending", "description": "A unique look, but full of love!"},
        {"name": "Daisy", "species": "Dog", "breed": "Border Collie", "age": 5, "gender": "Female", "status": "Available", "description": "Very intelligent and loves running."}
    ]

    # Assign a random shelter ID to each pet
    for pet in pets:
        pet["shelter_id"] = random.choice(shelter_ids)

    # Insert Pets into Database
    inserted_pets = await pets_collection.insert_many(pets)

asyncio.run(populate_database())
