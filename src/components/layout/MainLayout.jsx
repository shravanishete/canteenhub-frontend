function MainLayout({ currentUser, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage]   = useState("home");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAddUser, setShowAddUser]   = useState(false);

  const navItems = [
    { id:"home",    icon:"🏠", label:"Home" },
    { id:"orders",  icon:"🛒", label:"Orders" },
    { id:"status",  icon:"📦", label:"Order Status" },
    { id:"qr",      icon:"📷", label:"QR Scanner" },
    { id:"meals",   icon:"🍽️",  label:"Meal Slots" },
    { id:"reports", icon:"📊", label:"Reports" },
  ];

  const navigate = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  const initials = currentUser?.userId?.substring(5, 7).toUpperCase() || "SA";

  return (
    <div>
      {/* TOPBAR */}
      <div className="topbar">
        <button className="topbar-hamburger" onClick={() => setSidebarOpen(o => !o)}>
          {sidebarOpen ? "✕" : "☰"}
        </button>
        <div className="topbar-logo">🍴 CanteenHub</div>
        <div className="topbar-right">
          <span className="topbar-badge">{currentUser?.roleName}</span>
          <div className="topbar-avatar" onClick={() => setShowDropdown(d => !d)}>
            {initials}
            {showDropdown && (
              <div className="avatar-dropdown" onClick={e => e.stopPropagation()}>
                <div className="avatar-dropdown-item">👤 My Profile</div>
                <div className="avatar-dropdown-item">⚙️ Settings</div>
                <hr style={{ border:"none", borderTop:"1px solid var(--border)", margin:"4px 0" }} />
                <div className="avatar-dropdown-item danger" onClick={onLogout}>🚪 Logout</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SIDEBAR OVERLAY */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* SIDEBAR */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-user-card">
          <div className="sidebar-user-avatar">{initials}</div>
          <div>
            <div className="sidebar-user-name">Super Admin</div>
            <span className="sidebar-user-role">{currentUser?.roleName}</span>
          </div>
        </div>

        <div className="sidebar-nav">
          <div className="sidebar-section-label">Navigation</div>
          {navItems.map(item => (
            <div
              key={item.id}
              className={`sidebar-item ${activePage === item.id ? "active" : ""}`}
              onClick={() => navigate(item.id)}
            >
              <span className="sidebar-item-icon">{item.icon}</span>
              {item.label}
            </div>
          ))}

          <div className="sidebar-section-label" style={{ marginTop:12 }}>Management</div>
          <div
            className={`sidebar-item ${activePage === "users" ? "active" : ""}`}
            onClick={() => navigate("users")}
          >
            <span className="sidebar-item-icon">👥</span> User Management
          </div>
          <div
            className="sidebar-item"
            onClick={() => { setShowAddUser(true); setSidebarOpen(false); }}
          >
            <span className="sidebar-item-icon">➕</span> Add User
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-logout" onClick={onLogout}>
            <span>🚪</span> Logout
          </div>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div className="main-content" onClick={() => showDropdown && setShowDropdown(false)}>
        {activePage === "home" && (
          <HomePage currentUser={currentUser} onAddUser={(v) => setShowAddUser(v)} />
        )}
        {activePage === "orders" && (
          <PlaceholderPage icon="🛒" title="Orders" desc="Manage and track all meal orders here." />
        )}
        {activePage === "status" && (
          <PlaceholderPage icon="📦" title="Order Status" desc="Live status tracking for deliveries." />
        )}
        {activePage === "qr" && (
          <PlaceholderPage icon="📷" title="QR Scanner" desc="Delivery boys scan QR codes to confirm delivery." />
        )}
        {activePage === "meals" && (
          <PlaceholderPage icon="🍽️" title="Meal Slots" desc="Configure breakfast, lunch and dinner slots." />
        )}
        {activePage === "reports" && (
          <PlaceholderPage icon="📊" title="Reports" desc="View analytics and usage reports." />
        )}
        {activePage === "users" && (
          <HomePage currentUser={currentUser} onAddUser={(v) => setShowAddUser(v)} />
        )}
      </div>

      {/* ADD USER MODAL */}
      {showAddUser && (
        <AddUserModal
          onClose={() => setShowAddUser(false)}
          onSave={(user) => { setShowAddUser(false); }}
          creatorRole={currentUser?.roleName}
        />
      )}
    </div>
  );
}