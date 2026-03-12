import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import About from './pages/About';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <BrowserRouter>
      <div className={`app ${darkMode ? 'dark' : 'light'}`}>
        <Navbar darkMode={darkMode} onToggleMode={() => setDarkMode(d => !d)} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={
              <>
                <div className="page-header">
                  <h1 className="page-title">Client Manager</h1>
                  <p className="page-subtitle">
                    Live data from <code>jsonplaceholder.typicode.com</code> — Add, Edit, Delete, Favorites
                  </p>
                </div>
                <Dashboard />
              </>
            } />
            <Route path="/clients" element={
              <>
                <div className="page-header">
                  <h1 className="page-title">All Clients</h1>
                  <p className="page-subtitle">Browse and filter your client list</p>
                </div>
                <Clients />
              </>
            } />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
