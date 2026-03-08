from bson import ObjectId
from config import pets_collection
from config import shelters_collection
from models import Pet, Shelter
import pprint

printer = pprint.PrettyPrinter()

# Function returns an object in shape of Pet model but with id as string. 
def one_pet(pet):
    return {
        "id": str(pet["_id"]),
        "name": pet["name"],
        "species": pet["species"],
        "breed": pet["breed"],
        "age": pet["age"],
        "gender": pet["gender"],
        "status": pet["status"],
        "location": pet["location"],
        "description": pet.get("description", "No description available")
    }

# Function returns an object in shape of Shelter model but with id as string.
def one_shelter(shelter):
    return {
        "id": str(shelter["_id"]),
        "name": shelter["name"],
        "location": shelter["location"],
        "phone": shelter["phone"],
        "email": shelter["email"],
    }
