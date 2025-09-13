import React, { useEffect, useState } from "react";
import axios from "../api/axios";

function Contacts() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    axios.get("/contacts/1").then((res) => setContacts(res.data));
  }, []);

  return (
    <div className="contacts">
      <h3>My Contacts</h3>
      <ul>
        {contacts.map((c) => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Contacts;
