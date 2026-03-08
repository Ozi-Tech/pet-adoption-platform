import { useState } from 'react';
import './App.css';
import PetList from './components/PetList';
import ShelterList from './components/ShelterList';

function App() {
  const [activeTab, setActiveTab] = useState('pets');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  return (
    <div className="app">
      <header>
        <h1>Pet Adoption Platform</h1>
        <nav>
          <ul className="tabs">
            <li>
              <button 
                className={`tab-btn ${activeTab === 'pets' ? 'active' : ''}`}
                onClick={() => setActiveTab('pets')}
              >
                Pets
              </button>
            </li>
            <li>
              <button 
                className={`tab-btn ${activeTab === 'shelters' ? 'active' : ''}`}
                onClick={() => setActiveTab('shelters')}
              >
                Shelters
              </button>
            </li>
          </ul>
        </nav>
      </header>
      
      <main className="main-content">
        {activeTab === 'pets' ? <PetList /> : <ShelterList />}
      </main>
      
      <footer>
        <p>Pet Adoption Agency Inc. &copy; 2025 </p>
        <p>Ekene Ndubueze, Andrew Kim, Michael Li</p>
      </footer>
    </div>
  );
}

export default App;