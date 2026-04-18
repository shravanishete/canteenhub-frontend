function HomePage({ currentUser, onAddUser }) {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState("");
  const [toast, setToast]     = useState(null);

  useEffect(() => {
    API.getUsers().then(data => { setUsers(data); setLoading(false); });
  }, []);

  const handleDelete = async (userId) => {
    if (!confirm("Deactivate this user?")) return;
    try {
      await API.deleteUser(userId);
      setUsers(u => u.map(x => x.userId === userId ? { ...x, recEndDate: new Date().toISOString().split("T")[0] } : x));
      setToast({ msg: "User deactivated", type: "success" });
    } catch (e) {
      setToast({ msg: e.message, type: "error" });
    }
  };

  const handleAddUser = (newUser) => {
    setUsers(u => [newUser, ...u]);
    setToast({ msg: `${newUser.firstName} added successfully!`, type: "success" });
    onAddUser(false);
  };

  const filtered = users.filter(u =>
    `${u.firstName} ${u.lastName} ${u.email} ${u.roleName}`.toLowerCase().includes(search.toLowerCase())
  );

  const stats = [
    { icon: "👥", value: users.length,                                        label: "Total Users" },
    { icon: "🛡️",  value: users.filter(u => u.roleName === "admin").length,    label: "Admins" },
    { icon: "👤",  value: users.filter(u => u.roleName === "user").length,     label: "Employees" },
    { icon: "🚴",  value: users.filter(u => u.roleName === "delivery_boy").length, label: "Delivery" },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">👋 Welcome back!</div>
          <div className="page-subtitle">Here's what's happening in CanteenHub today.</div>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="table-card">
        <div className="table-card-header">
          <div className="table-card-title">All Users</div>
          <div style={{ display:"flex", gap:"10px", flexWrap:"wrap", alignItems:"center" }}>
            <div className="search-bar">
              <span>🔍</span>
              <input placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <button className="add-btn" onClick={() => onAddUser(true)}>
              ＋ Add User
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{ padding:"40px", textAlign:"center", color:"var(--text-muted)" }}>Loading users...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <div className="empty-state-title">No users found</div>
          </div>
        ) : (
          <div style={{ overflowX:"auto" }}>
            <table>
              <thead>
                <tr>
                  <th>Sr No</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Since</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => (
                  <tr key={u.userId}>
                    <td style={{ color:"var(--text-muted)", fontWeight:700 }}>#{String(i+1).padStart(2,"0")}</td>
                    <td>
                      <div className="td-name">
                        <div className="td-avatar">{u.firstName[0]}{u.lastName[0]}</div>
                        <span className="td-name-text">{u.firstName} {u.lastName}</span>
                      </div>
                    </td>
                    <td style={{ color:"var(--text-muted)" }}>{u.email}</td>
                    <td>{u.phoneNo}</td>
                    <td><span className={`badge badge-${u.roleName}`}>{u.roleName.replace("_"," ")}</span></td>
                    <td>
                      <span className={`badge ${u.recEndDate ? "badge-inactive" : "badge-active"}`}>
                        {u.recEndDate ? "Inactive" : "Active"}
                      </span>
                    </td>
                    <td style={{ color:"var(--text-muted)" }}>{u.recStartDate}</td>
                    <td>
                      <div style={{ display:"flex", gap:"6px" }}>
                        <button className="action-btn" title="Edit">✏️</button>
                        <button className="action-btn del" title="Deactivate" onClick={() => handleDelete(u.userId)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="table-footer">
          <span>Showing {filtered.length} of {users.length} users</span>
        </div>
      </div>

      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </>
  );
}