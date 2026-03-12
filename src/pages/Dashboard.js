import { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import ClientList from "../components/ClientList";
import ClientDetail from "./ClientDetail";
import ClientForm from "../components/ClientForm";

const PAGE_SIZE = 5;

function Dashboard() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState("name");
  const [page, setPage] = useState(1);
  const [showFavOnly, setShowFavOnly] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("fav_clients")) || []; }
    catch { return []; }
  });
  const [editingClient, setEditingClient] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("clients");
    if (saved) {
      setClients(JSON.parse(saved));
      setLoading(false);
    } else {
      axios
        .get("https://jsonplaceholder.typicode.com/users")
        .then(res => {
          setClients(res.data);
          localStorage.setItem("clients", JSON.stringify(res.data));
          setLoading(false);
        })
        .catch(() => { setError("Failed to load clients."); setLoading(false); });
    }
  }, []);

  const saveClients = (updated) => {
    setClients(updated);
    localStorage.setItem("clients", JSON.stringify(updated));
  };

  const addClient = (data) => {
    const newClient = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: { name: data.company || "—" },
      address: { city: data.city || "—", street: "", suite: "", zipcode: "" },
      website: "",
    };
    saveClients([...clients, newClient]);
    setShowForm(false);
  };

  const updateClient = (data) => {
    const updated = clients.map(c =>
      c.id === editingClient.id
        ? { ...c, name: data.name, email: data.email, phone: data.phone,
            company: { ...c.company, name: data.company || c.company.name },
            address: { ...c.address, city: data.city || c.address.city } }
        : c
    );
    saveClients(updated);
    setShowForm(false);
    setEditingClient(null);
  };

  const deleteClient = (id) => {
    saveClients(clients.filter(c => c.id !== id));
    setFavorites(prev => {
      const next = prev.filter(f => f !== id);
      localStorage.setItem("fav_clients", JSON.stringify(next));
      return next;
    });
  };

  const toggleFav = (id) => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id];
      localStorage.setItem("fav_clients", JSON.stringify(next));
      return next;
    });
  };

  const exportCSV = () => {
    const header = "Name,Email,Phone,Company,City";
    const rows = filtered.map(c =>
      `"${c.name}","${c.email}","${c.phone}","${c.company.name}","${c.address.city}"`
    );
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "clients.csv";
    a.click();
  };

  let filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.company.name.toLowerCase().includes(search.toLowerCase())
  );
  if (showFavOnly) filtered = filtered.filter(c => favorites.includes(c.id));
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "company") return a.company.name.localeCompare(b.company.name);
    if (sortBy === "city") return a.address.city.localeCompare(b.address.city);
    return 0;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="dashboard">
      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-number">{clients.length}</span>
          <span className="stat-label">Total Clients</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{filtered.length}</span>
          <span className="stat-label">Results</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{favorites.length}</span>
          <span className="stat-label">⭐ Favorites</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {loading ? "..." : <span style={{ color: "#4ecdc4" }}>✓ Live</span>}
          </span>
          <span className="stat-label">API Status</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <SearchBar value={search} onChange={v => { setSearch(v); setPage(1); }} />
        <div className="toolbar-actions">
          <select className="sort-select" value={sortBy} onChange={e => { setSortBy(e.target.value); setPage(1); }}>
            <option value="name">🔤 Name</option>
            <option value="company">🏢 Company</option>
            <option value="city">📍 City</option>
          </select>
          <button
            className={`fav-toggle ${showFavOnly ? 'active' : ''}`}
            onClick={() => { setShowFavOnly(v => !v); setPage(1); }}
          >
            ⭐ {showFavOnly ? "All" : "Favorites"}
          </button>
          <button className="add-btn" onClick={() => { setEditingClient(null); setShowForm(true); }}>
            ＋ Add Client
          </button>
          <button className="csv-btn" onClick={exportCSV}>
            📥 CSV
          </button>
        </div>
      </div>

      {error && <div className="error-banner">⚠️ {error}</div>}

      <ClientList
        clients={paginated}
        loading={loading}
        onSelect={setSelected}
        favorites={favorites}
        onToggleFav={toggleFav}
        onEdit={(client) => { setEditingClient(client); setShowForm(true); }}
        onDelete={deleteClient}
      />

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="pagination">
          <button className="page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>←</button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button key={i} className={`page-btn ${page === i + 1 ? 'active' : ''}`} onClick={() => setPage(i + 1)}>
              {i + 1}
            </button>
          ))}
          <button className="page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>→</button>
        </div>
      )}

      {selected && <ClientDetail client={selected} onBack={() => setSelected(null)} />}

      {showForm && (
        <ClientForm
          client={editingClient}
          onSave={editingClient ? updateClient : addClient}
          onClose={() => { setShowForm(false); setEditingClient(null); }}
        />
      )}
    </div>
  );
}

export default Dashboard;
