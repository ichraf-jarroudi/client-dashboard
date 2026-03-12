import { useState, useEffect } from "react";
import axios from "axios";

function ClientDetail({ client, onBack }) {
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/posts?userId=${client.id}`)
      .then(res => { setPosts(res.data.slice(0, 3)); setLoadingPosts(false); })
      .catch(() => setLoadingPosts(false));
  }, [client.id]);

  const colors = [
    "#6c63ff", "#4ecdc4", "#ff6b6b", "#f7b731",
    "#a29bfe", "#00cec9", "#fd79a8", "#fdcb6e"
  ];
  const color = colors[client.id % colors.length];
  const initials = client.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="detail-overlay" onClick={onBack}>
      <div className="detail-card" onClick={e => e.stopPropagation()}>
        <button className="detail-back" onClick={onBack}>← Back</button>

        <div className="detail-header">
          <div className="detail-avatar" style={{ background: color }}>{initials}</div>
          <div>
            <h2 className="detail-name">{client.name}</h2>
            <span className="detail-username">@{client.username}</span>
          </div>
        </div>

        <div className="detail-sections">
          <div className="detail-section">
            <h4>📬 Contact</h4>
            <p>✉️ <a href={`mailto:${client.email}`}>{client.email}</a></p>
            <p>📞 {client.phone}</p>
            <p>🌐 <a href={`http://${client.website}`} target="_blank" rel="noreferrer">{client.website}</a></p>
          </div>

          <div className="detail-section">
            <h4>📍 Address</h4>
            <p>{client.address.street}, {client.address.suite}</p>
            <p>{client.address.city} — {client.address.zipcode}</p>
          </div>

          <div className="detail-section">
            <h4>🏢 Company</h4>
            <p><strong>{client.company.name}</strong></p>
            <p style={{fontStyle:'italic', color:'#888'}}>" {client.company.catchPhrase} "</p>
          </div>

          <div className="detail-section">
            <h4>📝 Latest Posts</h4>
            {loadingPosts ? (
              <p style={{color:'#888'}}>Loading posts...</p>
            ) : posts.length === 0 ? (
              <p style={{color:'#888'}}>No posts found.</p>
            ) : (
              posts.map(post => (
                <div key={post.id} className="post-item">
                  <p className="post-title">{post.title}</p>
                  <p className="post-body">{post.body.slice(0, 80)}...</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClientDetail;
