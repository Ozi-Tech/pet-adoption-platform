from fastapi.encoders import jsonable_encoder
from fastapi.responses import JSONResponse
from bson.objectid import ObjectId
from typing import Optional
from models import *
from services import *
from config import *
from fastapi import HTTPException
import traceback

# Returns a pet object from DB
async def get_pet(pet_id: PydanticObjectId):
    try:
        print(pet_id)
        pet = await Pet.get(pet_id) 
        if pet is None:
            raise HTTPException(status_code=404, detail="Pet not found")
        return pet # Returns the document as a dictionary (Pydantic model automatically serialized)
    except Exception as e:
        print(f"Traceback: {traceback.format_exc()}")
        raise HTTPException(status_code=400, detail=f"Some error occurred: {str(e)}")
    
#returns all pets in the database
async def get_all_pets():
    try:
        results = await Pet.find_all().to_list()
        return results
    except Exception as e:
        raise HTTPException(status_code=400, detail=f'Some error occurred {e}')

# returns a shelter object in db
async def get_shelter(shelter_id: str):
    try:
        shelter = await Shelter.get(shelter_id)
        if shelter is None:
            raise HTTPException(status_code=404, detail="Shelter not found")
        
        return shelter
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Some error occured {e}")
  
#returns all shelters in database
async def get_all_shelters():
    try:
        shelters = await Shelter.find_all().to_list()
        return shelters
    except Exception as e:
        raise HTTPException(status_code=400, detail=f'Some error occurred {e}')

# inserts a pet object in database    
async def insert_pet(new_pet: Pet):
    try:
        await new_pet.save()
        return {"status_code": 201, "id":str(new_pet.id)}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Some error occured {e}")

# inserts a shelter object in database
async def insert_shelter(new_shelter: Shelter):
    try:
        await new_shelter.save()
        return {"status_code": 201, "id":str(new_shelter.id)}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Some error occured {e}")

# updates a pet object in db    
async def update_pet(pet_id: PydanticObjectId, updated_pet: dict):
    try:
        existing_pet = await Pet.get(pet_id)
        if existing_pet is None:
            raise HTTPException(status_code=404, detail="Pet not found")
        
        # Convert shelter_id to PydanticObjectId if it's a string
        if 'shelter_id' in updated_pet and isinstance(updated_pet['shelter_id'], str):
            updated_pet['shelter_id'] = PydanticObjectId(updated_pet['shelter_id'])

        await existing_pet.update({"$set": updated_pet})
        
        return {"status_code": 200, "message": "Pet updated successfully"}
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Some error occured {e}")

# updates a shelter object in db
async def update_shelter(shelter_id: PydanticObjectId, updated_shelter: dict):
    try:
        existing_shelter = await Shelter.get(shelter_id)
        if existing_shelter is None:
            raise HTTPException(status_code=404, detail="Shelter not found")

        await existing_shelter.update({"$set": updated_shelter})
        return {"status_code": 200, "message": "Shelter updated successfully"}
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Some error occured {e}")

# deletes a pet object in db
async def delete_pet(pet_id: PydanticObjectId):
    try:
        existing_pet = await Pet.get(pet_id)
        if existing_pet is None:
            raise HTTPException(status_code=404, detail="Pet not found")
        
        await existing_pet.delete()
        return {"status_code": 200, "message": "Pet deleted successfully"}
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Some error occured {e}")

# deletes a shelter object in db
async def delete_shelter(shelter_id: PydanticObjectId):
    try:
        existing_shelter = await Shelter.get(shelter_id)
        if existing_shelter is None:
            raise HTTPException(status_code=404, detail="Shelter not found")
        
        await existing_shelter.delete()
        return {"status_code": 200, "message": "Shelter deleted successfully"}
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Some error occured {e}")

# returns a list of pets at a shelter
async def get_shelter_pets(shelter_id: str):
    try:
        # Convert string ID to PydanticObjectId here
        shelter_obj_id = PydanticObjectId(shelter_id)

        shelter = await Shelter.get(shelter_obj_id)
        if shelter is None:
            raise HTTPException(status_code=404, detail="Shelter not found")
        
        pets = await Pet.find({"shelter_id": shelter_obj_id}).to_list()
        
        if not pets:
            raise HTTPException(status_code=404, detail="No pets in this shelter!")
        return pets
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Some error occured {e}")
  
# Gets all pets of a specific species at a specific shelter
async def get_pet_type_shelters(species: str, shelter_id: str):
    try:
        # Convert string ID to PydanticObjectId here
        shelter_obj_id = PydanticObjectId(shelter_id)

        shelter = await Shelter.get(shelter_obj_id)
        if shelter is None:
            raise HTTPException(status_code=404, detail="Shelter not found")
        
        pets = await Pet.find(
            {"species": species, "shelter_id": shelter_obj_id}).to_list()
        
        if not pets:
            raise HTTPException(status_code=404, detail=f"Seems we're out of {species} at this shelter!")
        return pets
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Some error occured {e}")