import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import axios from "axios";
import "./App.css";

function Home() {
  return (
    <div className="page">
      <h2>
        <span className="logo-icon">🐱</span>
        CatCare Tracker
      </h2>ß
      <p>
        Track your cat's health records, vet visits, medication reminders, and
        common behaviour care tips.
      </p>

      <div className="card-grid">
        <div className="card">
          <h2>🐱 Cats</h2>
          <p>Add and manage cat profiles.</p>
        </div>

        <div className="card">
          <h2>💉 Health Records</h2>
          <p>Track vaccines, vet visits, and medications.</p>
        </div>

        <div className="card">
          <h2>🐾 Behaviour Help</h2>
          <p>View common cat behaviour problems and solutions.</p>
        </div>
      </div>
    </div>
  );
}

function CatsPage() {
  const [cats, setCats] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    breed: "",
    weight: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = "http://localhost:5050/api/cats";

  const fetchCats = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);
      setCats(response.data);
    } catch (err) {
      setError("Failed to load cats.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCats();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      await axios.post(API_URL, {
        name: formData.name,
        age: Number(formData.age),
        breed: formData.breed,
        weight: Number(formData.weight),
        notes: formData.notes,
      });

      setFormData({
        name: "",
        age: "",
        breed: "",
        weight: "",
        notes: "",
      });

      fetchCats();
    } catch (err) {
      setError("Failed to add cat. Please check all required fields.");
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await axios.delete(`${API_URL}/${id}`);
      fetchCats();
    } catch (err) {
      setError("Failed to delete cat.");
    }
  };

  return (
    <div className="page">
      <h1>Cats</h1>
      <p>Add and manage cat profiles.</p>

      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Add Cat</h2>

        <input
          type="text"
          name="name"
          placeholder="Cat name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="breed"
          placeholder="Breed"
          value={formData.breed}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          step="0.1"
          name="weight"
          placeholder="Weight in kg"
          value={formData.weight}
          onChange={handleChange}
          required
        />

        <textarea
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
        />

        <button type="submit">Add Cat</button>
      </form>

      {loading && <p>Loading cats...</p>}
      {error && <p className="error">{error}</p>}

      <div className="list">
        {cats.map((cat) => (
          <div className="list-card" key={cat._id}>
            <h2>{cat.name}</h2>
            <p><strong>Age:</strong> {cat.age}</p>
            <p><strong>Breed:</strong> {cat.breed}</p>
            <p><strong>Weight:</strong> {cat.weight} kg</p>
            <p><strong>Notes:</strong> {cat.notes || "No notes"}</p>

            <button className="delete-btn" onClick={() => handleDelete(cat._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function HealthRecordsPage() {
  const [records, setRecords] = useState([]);
  const [cats, setCats] = useState([]);
  const [formData, setFormData] = useState({
    catId: "",
    type: "vaccine",
    title: "",
    date: "",
    nextDueDate: "",
    notes: "",
  });
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const RECORDS_API = "http://localhost:5050/api/health-records";
  const CATS_API = "http://localhost:5050/api/cats";

  const fetchCats = async () => {
    try {
      const response = await axios.get(CATS_API);
      setCats(response.data);
    } catch (err) {
      setError("Failed to load cats.");
    }
  };

  const fetchRecords = async () => {
    try {
      setLoading(true);
      setError("");

      let url = RECORDS_API;
      const params = [];

      if (filterType) {
        params.push(`type=${filterType}`);
      }

      if (search) {
        params.push(`search=${search}`);
      }

      if (params.length > 0) {
        url += `?${params.join("&")}`;
      }

      const response = await axios.get(url);
      setRecords(response.data);
    } catch (err) {
      setError("Failed to load health records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCats();
    fetchRecords();
  }, []);

  useEffect(() => {
    fetchRecords();
  }, [search, filterType]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      const payload = {
        catId: formData.catId,
        type: formData.type,
        title: formData.title,
        date: formData.date,
        nextDueDate: formData.nextDueDate || undefined,
        notes: formData.notes,
      };

      if (editingId) {
        await axios.put(`${RECORDS_API}/${editingId}`, payload);
      } else {
        await axios.post(RECORDS_API, payload);
      }

      setFormData({
        catId: "",
        type: "vaccine",
        title: "",
        date: "",
        nextDueDate: "",
        notes: "",
      });

      setEditingId(null);
      fetchRecords();
    } catch (err) {
      setError("Failed to save health record. Please check required fields.");
    }
  };

  const handleEdit = (record) => {
    setEditingId(record._id);

    setFormData({
      catId: record.catId?._id || record.catId,
      type: record.type,
      title: record.title,
      date: record.date ? record.date.slice(0, 10) : "",
      nextDueDate: record.nextDueDate ? record.nextDueDate.slice(0, 10) : "",
      notes: record.notes || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);

    setFormData({
      catId: "",
      type: "vaccine",
      title: "",
      date: "",
      nextDueDate: "",
      notes: "",
    });
  };


  const handleDelete = async (id) => {
    try {
      setError("");
      await axios.delete(`${RECORDS_API}/${id}`);
      fetchRecords();
    } catch (err) {
      setError("Failed to delete health record.");
    }
  };

  const formatType = (type) => {
    if (type === "vet_visit") return "Vet Visit";
    if (type === "medication") return "Medication";
    return "Vaccine";
  };

  return (
    <div className="page">
      <h1>Health Records</h1>
      <p>Track vaccines, vet visits, and medications for your cats.</p>

      <form className="form-card" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Health Record" : "Add Health Record"}</h2>

        <select
          name="catId"
          value={formData.catId}
          onChange={handleChange}
          required
        >
          <option value="">Select cat</option>
          {cats.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          required
        >
          <option value="vaccine">Vaccine</option>
          <option value="vet_visit">Vet Visit</option>
          <option value="medication">Medication</option>
        </select>

        <input
          type="text"
          name="title"
          placeholder="Title, e.g. Rabies Vaccine"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Next Due Date</label>
        <input
          type="date"
          name="nextDueDate"
          value={formData.nextDueDate}
          onChange={handleChange}
        />

        <textarea
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
        />

        <button type="submit">
          {editingId ? "Update Record" : "Add Record"}
        </button>

        {editingId && (
          <button type="button" className="secondary-btn" onClick={handleCancelEdit}>
            Cancel Edit
          </button>
        )}
      </form>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search records..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="vaccine">Vaccine</option>
          <option value="vet_visit">Vet Visit</option>
          <option value="medication">Medication</option>
        </select>
      </div>

      {loading && <p>Loading health records...</p>}
      {error && <p className="error">{error}</p>}

      <div className="list">
        {records.map((record) => (
          <div className="list-card" key={record._id}>
            <h2>{record.title}</h2>
            <p>
              <strong>Cat:</strong> {record.catId?.name || "Unknown cat"}
            </p>
            <p>
              <strong>Type:</strong> {formatType(record.type)}
            </p>
            <p>
              <strong>Date:</strong> {record.date?.slice(0, 10)}
            </p>
            <p>
              <strong>Next Due:</strong>{" "}
              {record.nextDueDate ? record.nextDueDate.slice(0, 10) : "N/A"}
            </p>
            <p>
              <strong>Notes:</strong> {record.notes || "No notes"}
            </p>

            <div className="button-row">
              <button onClick={() => handleEdit(record)}>
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(record._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {!loading && records.length === 0 && (
        <p>No health records found.</p>
      )}
    </div>
  );
}

function BehaviourGuidesPage() {
  const [guides, setGuides] = useState([]);
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = "http://localhost:5050/api/behaviour-guides";

  const fetchGuides = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);
      setGuides(response.data);

      if (response.data.length > 0) {
        setSelectedGuide(response.data[0]);
      }
    } catch (err) {
      setError("Failed to load behaviour guides.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuides();
  }, []);

  return (
    <div className="page">
      <h1>Behaviour Help</h1>
      <p>
        Choose a common cat behaviour problem to view possible causes and simple
        care suggestions.
      </p>

      {loading && <p>Loading behaviour guides...</p>}
      {error && <p className="error">{error}</p>}

      <div className="guide-layout">
        <div className="guide-menu">
          <h2>Problems</h2>

          {guides.map((guide) => (
            <button
              key={guide._id}
              className={
                selectedGuide?._id === guide._id
                  ? "guide-button active-guide"
                  : "guide-button"
              }
              onClick={() => setSelectedGuide(guide)}
            >
              {guide.problem}
            </button>
          ))}
        </div>

        <div className="guide-detail">
          {selectedGuide ? (
            <>
              <h2>{selectedGuide.problem}</h2>

              <h3>Possible Causes</h3>
              <ul>
                {selectedGuide.causes.map((cause, index) => (
                  <li key={index}>{cause}</li>
                ))}
              </ul>

              <h3>Suggested Solutions</h3>
              <ul>
                {selectedGuide.solutions.map((solution, index) => (
                  <li key={index}>{solution}</li>
                ))}
              </ul>

              <p className="note-box">
                Note: This guide is for basic care support only. If the problem
                continues or seems health-related, visit a vet.
              </p>
            </>
          ) : (
            <p>No behaviour guide selected.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <nav className="navbar">
        <h2>CatCare Tracker</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cats">Cats</Link>
          <Link to="/health-records">Health Records</Link>
          <Link to="/behaviour-guides">Behaviour Help</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cats" element={<CatsPage />} />
        <Route path="/health-records" element={<HealthRecordsPage />} />
        <Route path="/behaviour-guides" element={<BehaviourGuidesPage />} />
      </Routes>
    </Router>
  );
}

export default App;