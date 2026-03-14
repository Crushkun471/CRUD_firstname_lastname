import { useState } from "react";
import "./App.css";

function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [people, setPeople] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const handleSubmit = () => {
    if (firstName === "" || lastName === "") return;
    const personData = { first: firstName, last: lastName };

    if (editingIndex !== null) {
      const updatedPeople = [...people];
      updatedPeople[editingIndex] = personData;
      setPeople(updatedPeople);
      setEditingIndex(null);
    } else {
      setPeople([...people, personData]);
    }
    setFirstName("");
    setLastName("");
  };

  const deletePerson = (indexToDelete) => {
    setPeople(people.filter((_, index) => index !== indexToDelete));
  };

  const startEdit = (index) => {
    setFirstName(people[index].first);
    setLastName(people[index].last);
    setEditingIndex(index);
  };

  return (
    <div className="container">
      <div className="dashboard">
        {/* LEFT SIDE: Input Panel */}
        <div className="panel">
          <h2>{editingIndex !== null ? "Update Student" : "Student List"}</h2>
          <div className="inputs">
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
          <div className="button-stack">
            <button className="primary-btn" onClick={handleSubmit}>
              {editingIndex !== null ? "Save Changes" : "Add to List"}
            </button>
            {editingIndex !== null && (
              <button className="cancel-btn" onClick={() => { setEditingIndex(null); setFirstName(""); setLastName(""); }}>
                Cancel
              </button>
            )}
            <button onClick={() => setPeople([])} className="clear-btn">Clear All Records</button>
          </div>
        </div>

        {/* RIGHT SIDE: List Panel */}
        <div className="panel">
          <h3>Student Directory ({people.length})</h3>
          <ul className="people-list">
            {people.map((person, index) => (
              <li key={index} className="list-item">
                <span className="name-info">{person.first} {person.last}</span>
                <div className="item-actions">
                  <button className="edit-link" onClick={() => startEdit(index)}>Edit</button>
                  <button className="delete-link" onClick={() => deletePerson(index)}>Delete</button>
                </div>
              </li>
            ))}
            {people.length === 0 && <p style={{color: '#9ca3af', textAlign: 'center'}}>No records found.</p>}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;