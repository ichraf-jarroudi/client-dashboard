import { useState, useEffect } from "react";
import axios from "axios";
import ClientList from "../components/ClientList";
import ClientDetail from "./ClientDetail";

const STORAGE_KEY = "dashboard_clients";

function Clients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("fav_clients")) || []; }
    catch { return []; }
  });
  const [showFavOnly, setShowFavOnly] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setClients(JSON.parse(saved));
      setLoading(false);
    } else {
      axios.get("https://jsonplaceholder.typicode.com/users")
        .then(res => {
          setClients(res.data);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(res.data));
        })
        .finally(() => setLoading(false));
    }
  }, []);

  const toggleFav = (id) => {
    const updated = favorites.includes(id)
      ? favorites.filter(f => f !== id)
      : [...favorites, id];
    setFavorites(updated);
    localStorage.setItem("fav_clients", JSON.stringify(updated));
  };

  const filtered = clients
    .filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.company?.name?.toLowerCase().includes(search.toLowerCase())
    )
    .filter(c => showFavOnly ? favorites.includes(c.id) : true);

  return (
    <div className="clients-page">
      <div className="clients-toolbar">
        <input
          className="clients-search"
          placeholder="🔍 Search by name, email or company…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button
          className={`fav-toggle ${showFavOnly ? "active" : ""}`}
          onClick={() => setShowFavOnly(v => !v)}
        >
          ⭐ Favorites ({favorites.length})
        </button>
      </div>

      <p className="clients-count">{filtered.length} client{filtered.length !== 1 ? "s" : ""}</p>

      <ClientList
        clients={filtered}
        loading={loading}
        onSelect={setSelected}
        favorites={favorites}
        onToggleFav={toggleFav}
      />

      {selected && (
        <ClientDetail client={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

export default Clients;
