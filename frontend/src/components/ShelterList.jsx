import { useState, useEffect, useRef } from 'react';
import { fetchShelters, createShelter, updateShelter, deleteShelter, fetchShelterPets } from '../services/api';

function ShelterList() {
  const [shelters, setShelters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedShelter, setSelectedShelter] = useState(null);
  const [shelterPets, setShelterPets] = useState([]);
  const [viewingPets, setViewingPets] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Filter states for shelters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  
  // Filter states for shelter pets view
  const [petSearchTerm, setPetSearchTerm] = useState('');
  const [petFilterSpecies, setPetFilterSpecies] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    location: '',
    phone: '',
    email: ''
  });

  const formRef = useRef(null);

  // Fetch shelters on component mount
  useEffect(() => {
    loadShelters();
  }, []);

  const loadShelters = async () => {
    try {
      setLoading(true);
      const data = await fetchShelters();
      setShelters(data);
      setError(null);
    } catch (err) {
      setError('Failed to load shelters. Please try again later.');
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

  // Get filtered shelters based on search and filter criteria
  const getFilteredShelters = () => {
    return shelters.filter(shelter => {
      // Search by name or email
      const matchesSearch = 
        searchTerm === '' || 
        shelter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        shelter.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Filter by location
      const matchesLocation = 
        filterLocation === '' || 
        shelter.location.toLowerCase().includes(filterLocation.toLowerCase());
      
      return matchesSearch && matchesLocation;
    });
  };

  const filteredShelters = getFilteredShelters();

  // Get unique locations for filter dropdown
  const uniqueLocations = [...new Set(shelters.map(shelter => shelter.location))];

  // Get filtered pets in the shelter view
  const getFilteredShelterPets = () => {
    return shelterPets.filter(pet => {
      // Search by name or breed
      const matchesSearch = 
        petSearchTerm === '' ||
        pet.name.toLowerCase().includes(petSearchTerm.toLowerCase()) ||
        pet.breed.toLowerCase().includes(petSearchTerm.toLowerCase());
      
      // Filter by species
      const matchesSpecies = 
        petFilterSpecies === '' || 
        pet.species === petFilterSpecies;
      
      return matchesSearch && matchesSpecies;
    });
  };

  const filteredShelterPets = getFilteredShelterPets();

  // Get unique species for the pet filter dropdown
  const uniquePetSpecies = [...new Set(shelterPets.map(pet => pet.species))];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetPetFilters = () => {
    setPetSearchTerm('');
    setPetFilterSpecies('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      if (selectedShelter) {
        // Update existing shelter
        const updateData = {
          name: formData.name,
          location: formData.location,
          phone: formData.phone,
          email: formData.email
        };

        await updateShelter(selectedShelter._id, updateData);
      } else {
        // Create new shelter
        await createShelter(formData);
      }
      
      // Refresh shelters list
      await loadShelters();
      
      // Reset form
      resetForm();
      setShowForm(false);
      setError(null);
    } catch (err) {
      setError('Error saving shelter. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (shelter) => {
    setSelectedShelter(shelter);
    setFormData({
      name: shelter.name,
      location: shelter.location,
      phone: shelter.phone,
      email: shelter.email
    });
    setShowForm(true);
    setViewingPets(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this shelter?')) return;
    
    try {
      setLoading(true);
      await deleteShelter(id);
      
      // Refresh shelters list
      await loadShelters();
      setError(null);
    } catch (err) {
      setError('Error deleting shelter. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewPets = async (shelter) => {
    try {
      setLoading(true);
      setSelectedShelter(shelter);
      setShowForm(false);
      
      // Reset pet filters when viewing a new shelter
      resetPetFilters();

      const pets = await fetchShelterPets(shelter._id);
      setShelterPets(pets);
      setViewingPets(true);
      setError(null);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setShelterPets([]);
        setViewingPets(true);
      } else {
        setError(`Error fetching pets for ${shelter.name}. Please try again.`);
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddShelterClick = () => {
    resetForm();
    setShowForm(true);
    setViewingPets(false);
  };

  const handleCancelForm = () => {
    resetForm();
    setShowForm(false);
  };

  const resetForm = () => {
    setSelectedShelter(null);
    setFormData({
      name: '',
      location: '',
      phone: '',
      email: ''
    });
    setViewingPets(false);
  };

  if (loading && shelters.length === 0) return <div className="loading">Loading shelters...</div>;

  return (
    <div className="shelters-container">
      {viewingPets ? (
        <div className="shelter-pets">
          <div className="top-controls">
            <div className="left-controls">
              <button 
                onClick={() => setViewingPets(false)} 
                className="btn-back"
              >
                Back to Shelters
              </button>
              <h2>Pets at {selectedShelter.name}</h2>
            </div>
            
            <div className="right-controls">
              <button 
                onClick={() => handleViewPets(selectedShelter)} 
                className="btn-refresh"
              >
                Refresh
              </button>
            </div>
          </div>
        
          {/* Pet Search and Filter Controls */}
          {shelterPets.length > 0 && (
            <div className="filter-bar">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search pets by name or breed..."
                  value={petSearchTerm}
                  onChange={(e) => setPetSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="filter-selects">
                <select 
                  value={petFilterSpecies} 
                  onChange={(e) => setPetFilterSpecies(e.target.value)}
                >
                  <option value="">All Species</option>
                  {uniquePetSpecies.map(species => (
                    <option key={species} value={species}>{species}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        
          {loading ? (
            <div className="loading">Loading pets...</div>
          ) : shelterPets.length === 0 ? (
            <p>No pets found at this shelter.</p>
          ) : filteredShelterPets.length === 0 ? (
            <p>No pets found matching your filter criteria.</p>
          ) : (
          <>
            {/* Results stats */}
            <div className="results-stats">
              <p>Found {filteredShelterPets.length} pets {filteredShelterPets.length !== shelterPets.length ? `(filtered from ${shelterPets.length} total)` : ''}</p>
            </div>

            <div className="pets-grid">
              {filteredShelterPets.map(pet => (
                <div key={pet._id || pet.id} className="pet-card">
                  <h3>{pet.name}</h3>
                  <p><strong>Species:</strong> {pet.species}</p>
                  <p><strong>Breed:</strong> {pet.breed}</p>
                  <p><strong>Age:</strong> {pet.age}</p>
                  <p><strong>Gender:</strong> {pet.gender}</p>
                  <p><strong>Status:</strong> <span className={`status status-${pet.status.toLowerCase()}`}>{pet.status}</span></p>
                  <p><strong>Description:</strong> {pet.description || 'No description available'}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    ) : (
      <>
        {/* Top Navigation Bar with Search and Filters */}
        <div className="top-controls">
          <div className="left-controls">
            <button className="btn-primary" onClick={handleAddShelterClick}>
              Add New Shelter
            </button>
          </div>
          
          <div className="filter-bar">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search shelters by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="filter-selects">
              <select 
                value={filterLocation} 
                onChange={(e) => setFilterLocation(e.target.value)}
              >
                <option value="">All Locations</option>
                {uniqueLocations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        {/* Shelter Form (conditionally shown) */}
        {showForm && (
          <div className="form-container" ref={formRef}>
            <h2>{selectedShelter ? 'Edit Shelter' : 'Add New Shelter'}</h2>
            
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={handleSubmit} className="shelter-form">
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
                  <label htmlFor="location">Location:</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone:</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email:</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              
              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {selectedShelter ? 'Update Shelter' : 'Add Shelter'}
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
        
        {/* Shelters List */}
        <div className="list-section">
          <h2>Shelters List</h2>
          
          {/* Results stats */}
          <div className="results-stats">
            <p>Found {filteredShelters.length} shelters {filteredShelters.length !== shelters.length ? `(filtered from ${shelters.length} total)` : ''}</p>
          </div>
          
          {filteredShelters.length === 0 ? (
            <p>No shelters found matching your criteria.</p>
          ) : (
            <div className="shelters-grid">
              {filteredShelters.map(shelter => (
                <div key={shelter._id} className="shelter-card">
                  <h3>{shelter.name}</h3>
                  <p><strong>Location:</strong> {shelter.location}</p>
                  <p><strong>Phone:</strong> {shelter.phone}</p>
                  <p><strong>Email:</strong> {shelter.email}</p>
                  
                  <div className="card-actions">
                    <button 
                      onClick={() => handleViewPets(shelter)} 
                      className="btn-view"
                    >
                      View Pets
                    </button>
                    <button 
                      onClick={() => handleEdit(shelter)} 
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(shelter._id)} 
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
      </>
    )}
  </div>
);
}

export default ShelterList;