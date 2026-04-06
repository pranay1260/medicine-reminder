import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [medicines, setMedicines] = useState([]);
  const [name, setName] = useState("");
  const [time, setTime] = useState("");

  const loadData = () => {
    fetch("http://localhost:8080/api/medicines")
      .then(res => res.json())
      .then(data => setMedicines(data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const addMedicine = () => {
    if (!name || !time) return;

    fetch("http://localhost:8080/api/medicines", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        dosage: "1",
        time,
        taken: false
      })
    }).then(() => {
      setName("");
      setTime("");
      loadData();
    });
  };

  const markTaken = (id) => {
    fetch(`http://localhost:8080/api/medicines/${id}`, {
      method: "PUT"
    }).then(loadData);
  };

  const deleteMedicine = (id) => {
    fetch(`http://localhost:8080/api/medicines/${id}`, {
      method: "DELETE"
    }).then(loadData);
  };

  return (
    <div className="container">
      <h1>💊 Health Tracker Dashboard</h1>

      <div className="form">
        <input
          placeholder="Medicine Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          placeholder="Time"
          value={time}
          onChange={e => setTime(e.target.value)}
        />
        <button onClick={addMedicine}>Add</button>
      </div>

      <div className="list">
        {medicines.map(m => (
          <div className={`card ${m.taken ? "taken" : ""}`} key={m.id}>
            <h3>{m.name}</h3>
            <p>⏰ {m.time}</p>
            <p>Status: {m.taken ? "Taken ✅" : "Pending ❌"}</p>

            <div className="buttons">
              {!m.taken && (
                <button className="take" onClick={() => markTaken(m.id)}>
                  Take
                </button>
              )}
              <button className="delete" onClick={() => deleteMedicine(m.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;