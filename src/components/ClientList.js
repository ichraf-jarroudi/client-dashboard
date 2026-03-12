import ClientCard from "./ClientCard";

function ClientList({ clients, loading, onSelect, favorites, onToggleFav, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="loading-wrapper">
        <div className="spinner"></div>
        <p>Loading clients...</p>
      </div>
    );
  }

  if (clients.length === 0) {
    return (
      <div className="empty-state">
        <span style={{ fontSize: "3rem" }}>🔍</span>
        <p>No clients found.</p>
      </div>
    );
  }

  return (
    <div className="client-grid">
      {clients.map(client => (
        <ClientCard
          key={client.id}
          client={client}
          onClick={onSelect}
          isFav={favorites.includes(client.id)}
          onToggleFav={onToggleFav}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ClientList;
