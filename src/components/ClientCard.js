function ClientCard({ client, onClick, isFav, onToggleFav, onEdit, onDelete }) {
  const initials = client.name
    .split(" ")
    .map(n => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const colors = [
    "#6c63ff", "#4ecdc4", "#ff6b6b", "#f7b731",
    "#a29bfe", "#00cec9", "#fd79a8", "#fdcb6e"
  ];
  const color = colors[client.id % colors.length];

  return (
    <div className="client-card" onClick={() => onClick(client)}>
      <div className="client-avatar" style={{ background: color }}>
        {initials}
      </div>
      <div className="client-info">
        <h3 className="client-name">{client.name}</h3>
        <p className="client-detail">✉️ {client.email}</p>
        <p className="client-detail">📞 {client.phone}</p>
        <p className="client-detail">🏢 {client.company.name}</p>
      </div>
      <div className="client-actions">
        <button
          className={`fav-btn ${isFav ? 'active' : ''}`}
          onClick={e => { e.stopPropagation(); onToggleFav(client.id); }}
          title={isFav ? "Remove from favorites" : "Add to favorites"}
        >
          {isFav ? '⭐' : '☆'}
        </button>
        <button
          className="edit-btn"
          onClick={e => { e.stopPropagation(); onEdit(client); }}
          title="Edit client"
        >
          ✏️
        </button>
        <button
          className="delete-btn"
          onClick={e => {
            e.stopPropagation();
            if (window.confirm(`Delete "${client.name}"?`)) onDelete(client.id);
          }}
          title="Delete client"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default ClientCard;
