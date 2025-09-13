import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import Contacts from './components/Contacts';
import './styles.css';

function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [selectedContactId, setSelectedContactId] = useState(null);

  return (
    <div className="app-container">
      {/* Sidebar */}
      <Sidebar setActiveTab={setActiveTab} activeTab={activeTab} />

      {/* Main Section */}
      <div className="main-container">
        {/* 🔹 Top Bar */}
        <div className="topbar">
          <button className="topbar-btn">Message</button>
          <button className="topbar-btn">Dashboard</button>
        </div>

        {/* 🔹 Conditional Tabs */}
        {activeTab === 'chat' ? (
          <ChatWindow selectedContactId={selectedContactId} />
        ) : (
          <Contacts setSelectedContactId={setSelectedContactId} />
        )}
      </div>
    </div>
  );
}

export default App;
