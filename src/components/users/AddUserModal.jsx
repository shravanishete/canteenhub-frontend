function AddUserModal({ onClose, onSave, creatorRole }) {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phoneNo: "", password: "", roleName: "user" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim())  e.lastName  = "Required";
    if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email = "Valid email required";
    if (!form.phoneNo.match(/^\d{10}$/))     e.phoneNo = "10-digit phone required";
    if (form.password.length < 6)            e.password = "Min 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const result = await API.createUser(form);
      onSave(result);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const roleOptions = creatorRole === "superadmin"
    ? ["user", "admin", "delivery_boy"]
    : ["user", "delivery_boy"];

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <h2 className="modal-title">➕ Add User</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label>First Name</label>
            <input className="form-input" placeholder="Rahul" value={form.firstName} onChange={e => set("firstName", e.target.value)} />
            {errors.firstName && <span className="form-error">{errors.firstName}</span>}
          </div>
          <div className="form-field">
            <label>Last Name</label>
            <input className="form-input" placeholder="Sharma" value={form.lastName} onChange={e => set("lastName", e.target.value)} />
            {errors.lastName && <span className="form-error">{errors.lastName}</span>}
          </div>
        </div>

        <div className="form-field">
          <label>Email</label>
          <input className="form-input" type="email" placeholder="rahul@example.com" value={form.email} onChange={e => set("email", e.target.value)} />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-row">
          <div className="form-field">
            <label>Phone No</label>
            <input className="form-input" placeholder="9876543210" value={form.phoneNo} onChange={e => set("phoneNo", e.target.value)} />
            {errors.phoneNo && <span className="form-error">{errors.phoneNo}</span>}
          </div>
          <div className="form-field">
            <label>Role</label>
            <select className="form-input" value={form.roleName} onChange={e => set("roleName", e.target.value)}>
              {roleOptions.map(r => <option key={r} value={r}>{r.replace("_", " ").replace(/\b\w/g, c => c.toUpperCase())}</option>)}
            </select>
          </div>
        </div>

        <div className="form-field">
          <label>Password</label>
          <input className="form-input" type="password" placeholder="Min 6 characters" value={form.password} onChange={e => set("password", e.target.value)} />
          {errors.password && <span className="form-error">{errors.password}</span>}
        </div>

        <button className="form-submit" onClick={handleSubmit} disabled={loading}>
          {loading ? "Saving..." : "Create User"}
        </button>
      </div>
    </div>
  );
}