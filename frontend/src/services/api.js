import axios from 'axios';

// Create an axios instance with base configuration
const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Pet API functions
export const fetchPets = async () => {
  try {
    const response = await api.get('/pets');
    return response.data;
  } catch (error) {
    console.error('Error fetching pets:', error);
    throw error;
  }
};

export const fetchPetById = async (id) => {
  try {
    const response = await api.get(`/pets/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching pet ${id}:`, error);
    throw error;
  }
};

export const createPet = async (petData) => {
  try {
    const response = await api.post('/pets', petData);
    return response.data;
  } catch (error) {
    console.error('Error creating pet:', error);
    throw error;
  }
};

export const updatePet = async (id, petData) => {
  try {
    console.log(`Updating pet ${id} with data:`, petData);
    const response = await api.put(`/pets/${id}`, petData);
    console.log('Update response:', response.data);
    return response.data;
  } catch (error) {
    console.error(`Error updating pet ${id}:`, error);
    throw error;
  }
};

export const deletePet = async (id) => {
  try {
    const response = await api.delete(`/pets/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting pet ${id}:`, error);
    throw error;
  }
};

// Shelter API functions
export const fetchShelters = async () => {
  try {
    const response = await api.get('/shelters');
    return response.data;
  } catch (error) {
    console.error('Error fetching shelters:', error);
    throw error;
  }
};

export const fetchShelterById = async (id) => {
  try {
    const response = await api.get(`/shelters/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching shelter ${id}:`, error);
    throw error;
  }
};

export const createShelter = async (shelterData) => {
  try {
    const response = await api.post('/shelters', shelterData);
    return response.data;
  } catch (error) {
    console.error('Error creating shelter:', error);
    throw error;
  }
};

export const updateShelter = async (id, shelterData) => {
  try {
    // Make sure there's no _id in the data
    const { _id, ...dataToSend } = shelterData;

    const response = await api.put(`/shelters/${id}`, dataToSend);
    return response.data;
  } catch (error) {
    console.error(`Error updating shelter ${id}:`, error);
    throw error;
  }
};

export const deleteShelter = async (id) => {
  try {
    const response = await api.delete(`/shelters/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting shelter ${id}:`, error);
    throw error;
  }
};

// Get pets at a shelter
export const fetchShelterPets = async (shelterId) => {
  try {
    const response = await api.get(`/shelters/${shelterId}/pets`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching pets for shelter ${shelterId}:`, error);
    throw error;
  }
};

// Get pets of a specific type at a shelter
export const fetchPetTypeByShelter = async (species, shelterId) => {
  try {
    const response = await api.get(`/pets/${species}/shelters/${shelterId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching ${species} at shelter ${shelterId}:`, error);
    throw error;
  }
};