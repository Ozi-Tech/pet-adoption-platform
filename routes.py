from fastapi import APIRouter
from crud import *

router = APIRouter()

@router.get("/")
async def root():
    return JSONResponse(content={
        "title": "CST8276 25W Group Project",
        "group": "Group 10",
        "members": ["Andrew Kim, Ekene Ndubueze, Pavel Boukine, Jace Toulouse, Michael Li"],
        "topic": "Python, MongoDB: Pet Adoption Agency Inc.",
        "instructions": "Use postman to simulate requests to the API"
        })

#get all pets
@router.get("/pets")
async def all_pets():
    return await get_all_pets()


#get all shelters
@router.get("/shelters")
async def all_shelters():
    return await get_all_shelters()


#add a pet
@router.post("/pets")
async def create_pet(new_pet: Pet):
    return await insert_pet(new_pet)


#add a shelter    
@router.post("/shelters")
async def create_shelter(new_shelter: Shelter):
    return await insert_shelter(new_shelter)


# update a pet    
@router.put("/pets/{pet_id}")
async def edit_pet(pet_id: str, updated_pet: dict):
    return await update_pet(pet_id, updated_pet)


# update a shelter    
@router.put("/shelters/{shelter_id}")
async def edit_shelter(shelter_id: str, updated_shelter: dict):
    return await update_shelter(shelter_id, updated_shelter)


# delete a pet
@router.delete("/pets/{pet_id}")
async def remove_pet(pet_id: str):
    return await delete_pet(pet_id)


# delete a shelter    
@router.delete("/shelters/{shelter_id}")
async def remove_shelter(shelter_id: str):
    return await delete_shelter(shelter_id)


# get a pet by id    
@router.get("/pets/{pet_id}")
async def fetch_pet(pet_id: str):
    return await get_pet(pet_id)


# get a shelter by id    
@router.get("/shelters/{shelter_id}")
async def fetch_shelter(shelter_id: str):
    return await get_shelter(shelter_id)
    
    
# get all pets in a shelter
@router.get("/shelters/{shelter_id}/pets")
async def shelter_pets(shelter_id: str):
    return await get_shelter_pets(shelter_id)


# get all shelters with a specific pet species/type
@router.get("/pets/{species}/shelters/{shelter_id}")
async def pet_type_shelters(species: str, shelter_id: str):
    return await get_pet_type_shelters(species, shelter_id)
