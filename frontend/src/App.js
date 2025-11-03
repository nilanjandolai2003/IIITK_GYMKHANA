import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Home from './pages/Home';
import Events from './pages/Events';
import Clubs from './pages/Clubs';
import Awards from './pages/Awards';
import Members from './pages/Members';
import Election from './pages/Election';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'events':
        return <Events />;
      case 'clubs':
        return <Clubs />;
      case 'awards':
        return <Awards />;
      case 'members':
        return <Members />;
      case 'election':
        return <Election />;
      case 'gallery':
        return <Gallery />;
      case 'contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="container">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;