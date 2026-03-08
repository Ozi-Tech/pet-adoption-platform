from typing import Optional, List
from pydantic import BaseModel
from beanie import Document, Indexed, PydanticObjectId



class Pet(Document):
    name: str
    species: str
    breed: str
    age: int
    gender: str
    status: str  # Options: Available, Adopted, Pending
    shelter_id: PydanticObjectId  # References Shelter ID
    description: Optional[str] = None

    class Settings:
        name = "pets"

class Shelter(Document):
    name: str
    location: str
    phone: str
    email: str

    class Settings:
        name = "shelters"
