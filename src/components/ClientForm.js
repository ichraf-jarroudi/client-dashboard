import { useState } from "react";

function ClientForm({ client, onSave, onClose }) {
  const [form, setForm] = useState({
    name:    client?.name             || "",
    email:   client?.email            || "",
    phone:   client?.phone            || "",
    company: client?.company?.name    || "",
    city:    client?.address?.city    || "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSave(form);
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: "" }));
  };

  const fields = [
    { label: "Name *",   field: "name",    type: "text",  placeholder: "Full name" },
    { label: "Email *",  field: "email",   type: "email", placeholder: "email@example.com" },
    { label: "Phone",    field: "phone",   type: "text",  placeholder: "+216 XX XXX XXX" },
    { label: "Company",  field: "company", type: "text",  placeholder: "Company name" },
    { label: "City",     field: "city",    type: "text",  placeholder: "City" },
  ];

  return (
    <div className="form-overlay" onClick={onClose}>
      <div className="form-card" onClick={e => e.stopPropagation()}>

        <div className="form-header">
          <h2>{client ? "✏️ Edit Client" : "➕ Add Client"}</h2>
          <button className="form-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="client-form">
          {fields.map(({ label, field, type, placeholder }) => (
            <div className="form-group" key={field}>
              <label className="form-label">{label}</label>
              <input
                className={`form-input ${errors[field] ? "input-error" : ""}`}
                type={type}
                placeholder={placeholder}
                value={form[field]}
                onChange={e => handleChange(field, e.target.value)}
              />
              {errors[field] && <span className="form-error">{errors[field]}</span>}
            </div>
          ))}

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-save">
              {client ? "💾 Save Changes" : "✅ Add Client"}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

export default ClientForm;
