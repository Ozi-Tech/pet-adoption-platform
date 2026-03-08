import { useState, useEffect, useRef } from 'react';
import { fetchPets, fetchShelters, createPet, updatePet, deletePet } from '../services/api';

function PetList() {
  const [pets, setPets] = useState([]);
  const [shelters, setShelters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPet, setSelectedPet] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecies, setFilterSpecies] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterShelter, setFilterShelter] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    age: 0,
    gender: '',
    status: 'Available',
    shelter_id: '',
    description: ''
  });

  const formRef = useRef(null);

  // Fetch pets and shelters on component mount
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [petsData, sheltersData] = await Promise.all([
        fetchPets(),
        fetchShelters()
      ]);
      setPets(petsData);
      setShelters(sheltersData);
      setError(null);
    } catch (err) {
      setError('Failed to load data. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Scroll to form when it becomes visible
  useEffect(() => {
    if (showForm && formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [showForm]);


   // Get filtered pets based on search and filter criteria
   const getFilteredPets = () => {
    return pets.filter(pet => {
      // Search by name, species, or breed
      const matchesSearch = 
        searchTerm === '' || 
        pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pet.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pet.breed.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Filter by species
      const matchesSpecies = filterSpecies === '' || pet.species === filterSpecies;
      
      // Filter by status
      const matchesStatus = filterStatus === '' || pet.status === filterStatus;
      
      // Filter by shelter
      const matchesShelter = filterShelter === '' || pet.shelter_id === filterShelter;
      
      return matchesSearch && matchesSpecies && matchesStatus && matchesShelter;
    });
  };

  const filteredPets = getFilteredPets();

  // Get unique species for filter dropdown
  const uniqueSpecies = [...new Set(pets.map(pet => pet.species))];

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' ? parseInt(value, 10) || 0 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      if (selectedPet) {
        const petId = selectedPet._id || selectedPet.id;

        // Update existing pet
        const updateData = {
          name: formData.name,
          species: formData.species,
          breed: formData.breed,
          age: parseInt(formData.age, 10) || 0,
          gender: formData.gender,
          status: formData.status,
          description: formData.description,
          shelter_id: formData.shelter_id
        };

        await updatePet(selectedPet._id, updateData);
      
      } else {
        // Create new pet
        await createPet(formData);
      }
      
      // Refresh pets list
      //const updatedPets = 
      await fetchData();
      //
      
      // Reset form and hide it 
      resetForm();
      setShowForm(false);
      setError(null);
    } catch (err) {
      setError('Error saving pet. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (pet) => {
    setSelectedPet(pet);
    setFormData({
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      age: pet.age,
      gender: pet.gender,
      status: pet.status,
      shelter_id: pet.shelter_id,
      description: pet.description || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this pet?')) return;
    
    try {
      setLoading(true);
      await deletePet(id);
      
      // Refresh pets list
      const updatedPets = await fetchPets();
      setPets(updatedPets);
      setError(null);
    } catch (err) {
      setError('Error deleting pet. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSelectedPet(null);
    setFormData({
      name: '',
      species: '',
      breed: '',
      age: 0,
      gender: '',
      status: 'Available',
      shelter_id: '',
      description: ''
    });
  };

  const handleAddPetClick = () => {
    resetForm();
    setShowForm(true);
  };

  const handleCancelForm = () => {
    resetForm();
    setShowForm(false);
  };

  // Helper function to find shelter name by ID
  const getShelterName = (shelterId) => {
    const shelter = shelters.find(s => s._id === shelterId);
    return shelter ? shelter.name : 'Unknown Shelter';
  };

  if (loading && pets.length === 0) return <div className="loading">Loading pets...</div>;

  return (
    <div className="pets-container">
      {/* Top Navigation Bar with Search and Filters */}
      <div className="top-controls">
        <div className="left-controls">
          <button className="btn-primary" onClick={handleAddPetClick}>
            Add New Pet
          </button>
        </div>
        
        <div className="filter-bar">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name, species, or breed..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filter-selects">
            <select 
              value={filterSpecies} 
              onChange={(e) => setFilterSpecies(e.target.value)}
            >
              <option value="">All Species</option>
              {uniqueSpecies.map(species => (
                <option key={species} value={species}>{species}</option>
              ))}
            </select>
            
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Adopted">Adopted</option>
              <option value="Pending">Pending</option>
            </select>
            
            <select 
              value={filterShelter} 
              onChange={(e) => setFilterShelter(e.target.value)}
            >
              <option value="">All Shelters</option>
              {shelters.map(shelter => (
                <option key={shelter._id} value={shelter._id}>
                  {shelter.name} ({shelter.location})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      
      {/* Pet Form (conditionally shown) */}
      {showForm && (
        <div className="form-container" ref={formRef}>
          <h2>{selectedPet ? 'Edit Pet' : 'Add New Pet'}</h2>
          
          {error && <div className="error-message">{error}</div>}
      
      
      <form onSubmit={handleSubmit} className="pet-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            />
          </div>
        
          <div className="form-group">
            <label htmlFor="species">Species:</label>
            <input
              type="text"
              id="species"
              name="species"
              value={formData.species}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="breed">Breed:</label>
            <input
              type="text"
              id="breed"
              name="breed"
              value={formData.breed}
              onChange={handleInputChange}
              required
            />
          </div>
        
          <div className="form-group">
            <label htmlFor="age">Age:</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              min="0"
              required
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="gender">Gender:</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
              required
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
        
          <div className="form-group">
            <label htmlFor="status">Status:</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              required
            >
              <option value="Available">Available</option>
              <option value="Adopted">Adopted</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
        
        <div className ="form-row">
          <div className="form-group">
            <label htmlFor="shelter_id">Shelter:</label>
            <select
              id="shelter_id"
              name="shelter_id"
              value={formData.shelter_id}
              onChange={handleInputChange}
              required
            >
              <option value="">Select shelter</option>
              {shelters.map(shelter => {
                return (
                  <option key={shelter._id} value={shelter._id}>
                    {shelter.name} ({shelter.location})
                  </option>
                );
              })}
            </select>
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="description">Description:</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
            />
          </div>
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {selectedPet ? 'Update Pet' : 'Add Pet'}
          </button>
          
          <button 
            type="button" 
            className="btn-secondary" 
            onClick={handleCancelForm}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )}
      
      {/* Pets List */}
      <div className="list-section">
        <h2>Pets List</h2>
        

      {/* Results statistics */}
      <div className="results-stats">
        <p>Found {filteredPets.length} pets {filteredPets.length !== pets.length ? `(filtered from ${pets.length} total)` : ''}</p>
      </div>
      
      {filteredPets.length === 0 ? (
        <p>No pets found matching your criteria.</p>
      ) : (
        <div className="pets-grid">
          {filteredPets.map(pet => (
            <div key={pet._id} className="pet-card">
              <h3>{pet.name}</h3>
              <p><strong>Species:</strong> {pet.species}</p>
              <p><strong>Breed:</strong> {pet.breed}</p>
              <p><strong>Age:</strong> {pet.age}</p>
              <p><strong>Gender:</strong> {pet.gender}</p>
              <p><strong>Status:</strong> <span className={`status status-${pet.status.toLowerCase()}`}>{pet.status}</span></p>
              <p><strong>Shelter:</strong> {getShelterName(pet.shelter_id)}</p>
              <p><strong>Description:</strong> {pet.description || 'No description available'}</p>
              
              <div className="card-actions">
                <button 
                  onClick={() => handleEdit(pet)} 
                  className="btn-edit"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(pet._id)} 
                  className="btn-delete"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
  );
}

export default PetList;