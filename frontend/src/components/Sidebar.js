function Sidebar({ activeTab, setActiveTab }) {
  return (
    <div className="sidebar">
      <button
        className={activeTab === "chat" ? "active" : ""}
        onClick={() => setActiveTab("chat")}
      >
        Chat
      </button>
      <button
        className={activeTab === "contacts" ? "active" : ""}
        onClick={() => setActiveTab("contacts")}
      >
        Contacts
      </button>
    </div>
  );
}

export default Sidebar;
