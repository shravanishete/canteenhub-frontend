import { useState, useEffect } from "react";
import API, { setAuthToken } from "./services/api";
import { subscribeUsers } from "./services/realtimeUsers";

// ─── STYLES ───────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=DM+Sans:wght@400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --brand:        #FD9F21;
    --brand-dark:   #e8880a;
    --brand-light:  #fff3e0;
    --brand-pale:   #fffbf5;
    --text:         #1a1a2e;
    --text-muted:   #6b7280;
    --text-light:   #9ca3af;
    --surface:      #ffffff;
    --surface2:     #f8f9fa;
    --border:       #e5e7eb;
    --shadow:       0 4px 24px rgba(253,159,33,0.12);
    --shadow-lg:    0 8px 40px rgba(253,159,33,0.18);
    --radius:       14px;
    --radius-sm:    8px;
    --sidebar-w:    260px;
    --topbar-h:     64px;
    --font-head:    'Nunito', sans-serif;
    --font-body:    'DM Sans', sans-serif;
  }

  body { font-family: var(--font-body); background: var(--surface2); color: var(--text); overflow-x: hidden; }

  /* ── LOGIN PAGE ── */
  .login-page {
    min-height: 100vh;
    background: var(--brand);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px;
    position: relative;
    overflow: hidden;
  }
  .login-bg-circle {
    position: absolute;
    border-radius: 50%;
    background: rgba(255,255,255,0.08);
    pointer-events: none;
  }
  .login-logo {
    font-family: var(--font-head);
    font-size: 42px;
    font-weight: 900;
    color: white;
    letter-spacing: -1px;
    margin-bottom: 8px;
    text-shadow: 0 2px 12px rgba(0,0,0,0.15);
    animation: fadeDown 0.6s ease both;
  }
  .login-tagline {
    color: rgba(255,255,255,0.85);
    font-size: 14px;
    font-family: var(--font-body);
    margin-bottom: 36px;
    animation: fadeDown 0.6s 0.1s ease both;
  }
  .login-card {
    background: white;
    width: 100%;
    max-width: 380px;
    border-radius: 24px;
    padding: 36px 32px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.2);
    animation: fadeUp 0.5s 0.2s ease both;
  }
  .login-tabs {
    display: flex;
    background: var(--surface2);
    border-radius: 10px;
    padding: 4px;
    margin-bottom: 28px;
  }
  .login-tab {
    flex: 1;
    padding: 10px;
    text-align: center;
    border-radius: 8px;
    font-family: var(--font-head);
    font-weight: 700;
    font-size: 15px;
    cursor: pointer;
    transition: all 0.2s;
    color: var(--text-muted);
    border: none;
    background: transparent;
  }
  .login-tab.active {
    background: var(--brand);
    color: white;
    box-shadow: 0 2px 8px rgba(253,159,33,0.4);
  }
  .input-group {
    position: relative;
    margin-bottom: 16px;
  }
  .input-icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 16px;
    color: var(--text-muted);
  }
  .login-input {
    width: 100%;
    padding: 13px 14px 13px 42px;
    border: 1.5px solid var(--border);
    border-radius: 10px;
    font-family: var(--font-body);
    font-size: 15px;
    color: var(--text);
    outline: none;
    transition: border 0.2s;
    background: var(--surface2);
  }
  .login-input:focus { border-color: var(--brand); background: white; }
  .login-error { color: #ef4444; font-size: 12px; margin-top: 4px; display: block; }
  .login-btn {
    width: 100%;
    padding: 14px;
    background: var(--brand);
    color: white;
    border: none;
    border-radius: 10px;
    font-family: var(--font-head);
    font-weight: 800;
    font-size: 16px;
    cursor: pointer;
    margin-top: 8px;
    transition: all 0.2s;
    box-shadow: 0 4px 16px rgba(253,159,33,0.4);
  }
  .login-btn:hover { background: var(--brand-dark); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(253,159,33,0.5); }
  .login-forgot { text-align: center; margin-top: 16px; color: var(--brand); font-size: 13px; cursor: pointer; font-weight: 600; }

  /* ── TOPBAR ── */
  .topbar {
    position: fixed;
    top: 0; left: 0; right: 0;
    height: var(--topbar-h);
    background: var(--brand);
    display: flex;
    align-items: center;
    padding: 0 20px;
    z-index: 200;
    box-shadow: 0 2px 20px rgba(253,159,33,0.4);
  }
  .topbar-hamburger {
    width: 40px; height: 40px;
    border-radius: 10px;
    background: rgba(255,255,255,0.2);
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s;
    flex-shrink: 0;
  }
  .topbar-hamburger:hover { background: rgba(255,255,255,0.3); }
  .topbar-logo {
    font-family: var(--font-head);
    font-weight: 900;
    font-size: 22px;
    color: white;
    margin-left: 14px;
    letter-spacing: -0.5px;
    flex: 1;
  }
  .topbar-right { display: flex; align-items: center; gap: 12px; }
  .topbar-badge {
    background: rgba(255,255,255,0.2);
    color: white;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 700;
    font-family: var(--font-head);
    text-transform: capitalize;
  }
  .topbar-avatar {
    width: 38px; height: 38px;
    border-radius: 50%;
    background: white;
    color: var(--brand-dark);
    font-family: var(--font-head);
    font-weight: 900;
    font-size: 15px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    position: relative;
    transition: transform 0.2s;
  }
  .topbar-avatar:hover { transform: scale(1.08); }
  .avatar-dropdown {
    position: absolute;
    top: 48px; right: 0;
    background: white;
    border-radius: 12px;
    padding: 8px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.15);
    min-width: 160px;
    border: 1px solid var(--border);
    z-index: 300;
  }
  .avatar-dropdown-item {
    padding: 10px 14px;
    border-radius: 8px;
    font-size: 14px;
    font-family: var(--font-body);
    cursor: pointer;
    transition: background 0.15s;
    display: flex; align-items: center; gap: 8px;
    color: var(--text);
  }
  .avatar-dropdown-item:hover { background: var(--brand-light); color: var(--brand-dark); }
  .avatar-dropdown-item.danger:hover { background: #fef2f2; color: #ef4444; }

  /* ── SIDEBAR ── */
  .sidebar {
    position: fixed;
    top: var(--topbar-h);
    left: 0;
    bottom: 0;
    width: var(--sidebar-w);
    background: white;
    border-right: 1px solid var(--border);
    transform: translateX(-100%);
    transition: transform 0.3s cubic-bezier(0.4,0,0.2,1);
    z-index: 150;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .sidebar.open { transform: translateX(0); }
  .sidebar-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.3);
    z-index: 140;
    top: var(--topbar-h);
  }
  .sidebar-user-card {
    padding: 20px 18px;
    background: var(--brand-light);
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .sidebar-user-avatar {
    width: 44px; height: 44px;
    border-radius: 50%;
    background: var(--brand);
    color: white;
    font-family: var(--font-head);
    font-weight: 900;
    font-size: 18px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .sidebar-user-name { font-family: var(--font-head); font-weight: 800; font-size: 15px; }
  .sidebar-user-role {
    font-size: 12px;
    color: var(--brand-dark);
    background: var(--brand-light);
    border: 1px solid var(--brand);
    border-radius: 20px;
    padding: 2px 10px;
    font-weight: 700;
    display: inline-block;
    margin-top: 2px;
    text-transform: capitalize;
  }
  .sidebar-nav { flex: 1; padding: 12px 10px; overflow-y: auto; }
  .sidebar-section-label {
    font-size: 10px;
    font-weight: 800;
    color: var(--text-light);
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 8px 10px 4px;
  }
  .sidebar-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s;
    font-family: var(--font-body);
    font-size: 15px;
    font-weight: 500;
    color: var(--text-muted);
    margin-bottom: 2px;
    position: relative;
  }
  .sidebar-item:hover { background: var(--brand-light); color: var(--brand-dark); }
  .sidebar-item.active {
    background: var(--brand);
    color: white;
    font-weight: 600;
    box-shadow: 0 2px 12px rgba(253,159,33,0.35);
  }
  .sidebar-item-icon { font-size: 18px; width: 22px; text-align: center; }
  .sidebar-bottom {
    padding: 16px 10px;
    border-top: 1px solid var(--border);
  }
  .sidebar-logout {
    display: flex; align-items: center; gap: 12px;
    padding: 12px 14px;
    border-radius: 10px;
    cursor: pointer;
    color: #ef4444;
    font-size: 15px;
    font-weight: 600;
    transition: background 0.15s;
  }
  .sidebar-logout:hover { background: #fef2f2; }

  /* ── MAIN CONTENT ── */
  .main-content {
    margin-top: var(--topbar-h);
    padding: 28px;
    min-height: calc(100vh - var(--topbar-h));
    transition: margin-left 0.3s;
  }

  /* ── PAGE HEADER ── */
  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
    flex-wrap: wrap;
    gap: 12px;
  }
  .page-title {
    font-family: var(--font-head);
    font-size: 26px;
    font-weight: 900;
    color: var(--text);
    letter-spacing: -0.5px;
  }
  .page-subtitle { font-size: 14px; color: var(--text-muted); margin-top: 2px; }

  /* ── STAT CARDS ── */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 16px;
    margin-bottom: 28px;
  }
  .stat-card {
    background: white;
    border-radius: var(--radius);
    padding: 20px;
    border: 1px solid var(--border);
    position: relative;
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .stat-card:hover { transform: translateY(-3px); box-shadow: var(--shadow); }
  .stat-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: var(--brand);
  }
  .stat-icon { font-size: 28px; margin-bottom: 8px; }
  .stat-value { font-family: var(--font-head); font-size: 32px; font-weight: 900; color: var(--text); line-height: 1; }
  .stat-label { font-size: 13px; color: var(--text-muted); margin-top: 4px; font-weight: 500; }

  /* ── TABLE ── */
  .table-card {
    background: white;
    border-radius: var(--radius);
    border: 1px solid var(--border);
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(0,0,0,0.04);
  }
  .table-card-header {
    padding: 20px 24px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }
  .table-card-title { font-family: var(--font-head); font-size: 18px; font-weight: 800; }
  .search-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--surface2);
    border: 1.5px solid var(--border);
    border-radius: 10px;
    padding: 8px 14px;
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--text-muted);
    min-width: 220px;
  }
  .search-bar input {
    background: transparent;
    border: none;
    outline: none;
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--text);
    width: 100%;
  }
  .add-btn {
    background: var(--brand);
    color: white;
    border: none;
    border-radius: 10px;
    padding: 10px 20px;
    font-family: var(--font-head);
    font-weight: 800;
    font-size: 14px;
    cursor: pointer;
    display: flex; align-items: center; gap: 6px;
    transition: all 0.2s;
    box-shadow: 0 2px 10px rgba(253,159,33,0.35);
  }
  .add-btn:hover { background: var(--brand-dark); transform: translateY(-1px); }
  table { width: 100%; border-collapse: collapse; }
  thead tr { background: var(--brand-pale); border-bottom: 2px solid var(--brand-light); }
  th {
    padding: 14px 18px;
    text-align: left;
    font-family: var(--font-head);
    font-size: 12px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: var(--text-muted);
    white-space: nowrap;
  }
  td { padding: 14px 18px; font-size: 14px; border-bottom: 1px solid var(--border); vertical-align: middle; }
  tbody tr { transition: background 0.15s; }
  tbody tr:hover { background: var(--brand-pale); }
  tbody tr:last-child td { border-bottom: none; }
  .td-name { display: flex; align-items: center; gap: 10px; }
  .td-avatar {
    width: 34px; height: 34px;
    border-radius: 50%;
    background: var(--brand-light);
    color: var(--brand-dark);
    font-family: var(--font-head);
    font-weight: 900;
    font-size: 13px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .td-name-text { font-weight: 600; font-family: var(--font-head); font-size: 14px; }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 700;
    font-family: var(--font-head);
    text-transform: capitalize;
  }
  .badge-superadmin { background: #fde8ff; color: #9333ea; }
  .badge-admin      { background: #fef3c7; color: #d97706; }
  .badge-supervisor { background: #ede9fe; color: #6d28d9; }
  .badge-user       { background: #dbeafe; color: #1d4ed8; }
  .badge-delivery_boy { background: #dcfce7; color: #16a34a; }
  .badge-active     { background: #dcfce7; color: #16a34a; }
  .badge-inactive   { background: #fee2e2; color: #dc2626; }
  .action-btn {
    background: none;
    border: 1.5px solid var(--border);
    border-radius: 8px;
    width: 32px; height: 32px;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.15s;
    display: inline-flex; align-items: center; justify-content: center;
  }
  .action-btn:hover { border-color: var(--brand); background: var(--brand-light); }
  .action-btn.del:hover { border-color: #ef4444; background: #fef2f2; }
  .table-footer { padding: 14px 24px; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; font-size: 13px; color: var(--text-muted); }

  /* ── MODAL ── */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.45);
    z-index: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: fadeIn 0.2s ease;
  }
  .modal-box {
    background: white;
    border-radius: 20px;
    width: 100%;
    max-width: 440px;
    padding: 32px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.2);
    position: relative;
    animation: fadeUp 0.25s ease;
  }
  .modal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
  .modal-title { font-family: var(--font-head); font-size: 22px; font-weight: 900; }
  .modal-close {
    width: 34px; height: 34px;
    border-radius: 50%;
    border: none;
    background: var(--surface2);
    cursor: pointer;
    font-size: 16px;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.15s;
  }
  .modal-close:hover { background: var(--border); }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
  .form-field { display: flex; flex-direction: column; gap: 5px; margin-bottom: 12px; }
  .form-field label { font-size: 13px; font-weight: 600; color: var(--text-muted); font-family: var(--font-head); }
  .form-input {
    padding: 11px 14px;
    border: 1.5px solid var(--border);
    border-radius: 10px;
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--text);
    outline: none;
    transition: border 0.2s;
    background: var(--surface2);
    width: 100%;
  }
  .form-input:focus { border-color: var(--brand); background: white; }
  .form-error { color: #ef4444; font-size: 11px; }
  .form-submit {
    width: 100%;
    padding: 14px;
    background: var(--brand);
    color: white;
    border: none;
    border-radius: 10px;
    font-family: var(--font-head);
    font-weight: 800;
    font-size: 16px;
    cursor: pointer;
    margin-top: 8px;
    transition: all 0.2s;
    box-shadow: 0 4px 16px rgba(253,159,33,0.35);
  }
  .form-submit:hover { background: var(--brand-dark); transform: translateY(-1px); }
  .form-submit:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  /* ── TOAST ── */
  .toast {
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: #1a1a2e;
    color: white;
    padding: 14px 20px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 600;
    font-family: var(--font-head);
    display: flex; align-items: center; gap: 10px;
    z-index: 9999;
    box-shadow: 0 8px 32px rgba(0,0,0,0.2);
    animation: slideUp 0.3s ease;
  }
  .toast.success { border-left: 4px solid #22c55e; }
  .toast.error   { border-left: 4px solid #ef4444; }

  /* ── EMPTY STATE ── */
  .empty-state { text-align: center; padding: 60px 20px; color: var(--text-muted); }
  .empty-state-icon { font-size: 48px; margin-bottom: 12px; }
  .empty-state-title { font-family: var(--font-head); font-size: 18px; font-weight: 800; color: var(--text); }

  /* ── PLACEHOLDER PAGES ── */
  .placeholder-page {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    min-height: 50vh;
    text-align: center;
    color: var(--text-muted);
  }
  .placeholder-page .icon { font-size: 64px; margin-bottom: 16px; }
  .placeholder-page h2 { font-family: var(--font-head); font-size: 24px; font-weight: 900; color: var(--text); }
  .placeholder-page p { margin-top: 8px; font-size: 15px; }
  .coming-badge {
    background: var(--brand-light);
    color: var(--brand-dark);
    border: 1px solid var(--brand);
    border-radius: 20px;
    padding: 4px 14px;
    font-size: 12px;
    font-weight: 700;
    margin-top: 12px;
    display: inline-block;
    font-family: var(--font-head);
  }

  /* ── ANIMATIONS ── */
  @keyframes fadeDown  { from { opacity:0; transform:translateY(-16px) } to { opacity:1; transform:none } }
  @keyframes fadeUp    { from { opacity:0; transform:translateY(16px)  } to { opacity:1; transform:none } }
  @keyframes fadeIn    { from { opacity:0 } to { opacity:1 } }
  @keyframes slideUp   { from { opacity:0; transform:translateY(20px) } to { opacity:1; transform:none } }

  /* ── SCROLLBAR ── */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--brand-light); border-radius: 10px; }

  /* ── RESPONSIVE ── */
  @media (max-width: 600px) {
    .main-content { padding: 16px; }
    .form-row { grid-template-columns: 1fr; }
    .stats-grid { grid-template-columns: 1fr 1fr; }
    th, td { padding: 10px 12px; }
    .table-card-header { flex-direction: column; align-items: stretch; }
    .search-bar { min-width: unset; }
  }
`;

// ─── TOAST ────────────────────────────────────────────────────────────────────
function Toast({ msg, type, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={`toast ${type}`}>
      {type === "success" ? "✅" : "❌"} {msg}
    </div>
  );
}

// ─── ADD USER MODAL ───────────────────────────────────────────────────────────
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
    ? ["admin", "user", "supervisor", "delivery_boy"]
    : ["user", "supervisor", "delivery_boy"];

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

// ─── HOME PAGE (User Table) ───────────────────────────────────────────────────
function HomePage({ currentUser, onAddUser }) {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState("");
  const [toast, setToast]     = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeUsers((data) => {
      setUsers(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleDelete = async (userId) => {
    if (!confirm("Deactivate this user?")) return;
    try {
      await API.deleteUser(userId);
      setToast({ msg: "User deactivated", type: "success" });
    } catch (e) {
      setToast({ msg: e.message, type: "error" });
    }
  };

  const handleEdit = async (user) => {
    const firstName = prompt("Update first name", user.firstName);
    if (firstName === null) return;
    const lastName = prompt("Update last name", user.lastName);
    if (lastName === null) return;
    const phoneNo = prompt("Update phone number", user.phoneNo);
    if (phoneNo === null) return;

    try {
      await API.updateUser(user.userId, { firstName, lastName, phoneNo });
      setToast({ msg: "User updated", type: "success" });
    } catch (e) {
      setToast({ msg: e.message, type: "error" });
    }
  };

  const filtered = users.filter(u =>
    `${u.firstName} ${u.lastName} ${u.email} ${u.roleName}`.toLowerCase().includes(search.toLowerCase())
  );

  const stats = [
    { icon: "👥", value: users.length,                                        label: "Total Users" },
    { icon: "🛡️",  value: users.filter(u => u.roleName === "admin").length,    label: "Admins" },
    { icon: "👤",  value: users.filter(u => u.roleName === "user").length,     label: "Users" },
    { icon: "🧭",  value: users.filter(u => u.roleName === "supervisor").length, label: "Supervisors" },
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
            {currentUser?.roleName !== "supervisor" && (
              <button className="add-btn" onClick={() => onAddUser(true)}>
                ＋ Add User
              </button>
            )}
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
                        {currentUser?.roleName !== "supervisor" && (
                          <>
                            <button className="action-btn" title="Edit" onClick={() => handleEdit(u)}>✏️</button>
                            <button className="action-btn del" title="Deactivate" onClick={() => handleDelete(u.userId)}>🗑️</button>
                          </>
                        )}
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

// ─── PLACEHOLDER PAGES ────────────────────────────────────────────────────────
function PlaceholderPage({ icon, title, desc }) {
  return (
    <div className="placeholder-page">
      <div className="icon">{icon}</div>
      <h2>{title}</h2>
      <p>{desc}</p>
      <span className="coming-badge">Coming Soon</span>
    </div>
  );
}

// ─── MAIN LAYOUT ──────────────────────────────────────────────────────────────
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
            <div className="sidebar-user-name">{`${currentUser?.roleName || "User"}`}</div>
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
          {currentUser?.roleName !== "supervisor" && (
            <div
              className="sidebar-item"
              onClick={() => { setShowAddUser(true); setSidebarOpen(false); }}
            >
              <span className="sidebar-item-icon">➕</span> Add User
            </div>
          )}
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

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    if (!email || !password) { setError("Please fill in all fields"); return; }
    setLoading(true);
    try {
      const result = await API.login(email, password);
      onLogin(result);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* BG circles */}
      {[["-80px","-80px","300px"],["auto","60px","200px","right"],["auto","-60px","250px"]].map(([top,right,size,pos],i) => (
        <div key={i} className="login-bg-circle" style={{ width:size, height:size, top, right: pos === "right" ? right : "auto", left: pos !== "right" ? (i===2?"auto":"-60px") : "auto", bottom: i===2?right:"auto" }} />
      ))}

      <div className="login-logo">🍴 CanteenHub</div>
      <div className="login-tagline">Smart canteen management for your organisation</div>

      <div className="login-card">
        <div className="login-tabs">
          <button className={`login-tab ${isLogin ? "active" : ""}`} onClick={() => { setIsLogin(true); setError(""); }}>Log In</button>
          <button className={`login-tab ${!isLogin ? "active" : ""}`} onClick={() => { setIsLogin(false); setError(""); }}>Sign Up</button>
        </div>

        {isLogin ? (
          <>
            <div className="input-group">
              <span className="input-icon">📧</span>
              <input className="login-input" type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
            </div>
            <div className="input-group">
              <span className="input-icon">🔒</span>
              <input className="login-input" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
            </div>
            {error && <span className="login-error">⚠️ {error}</span>}
            <button className="login-btn" onClick={handleLogin} disabled={loading}>
              {loading ? "Logging in..." : "Log In →"}
            </button>
            <div className="login-forgot">Forgot Password?</div>
            <div style={{ marginTop:16, padding:12, background:"#fffbf5", borderRadius:8, border:"1px solid #fde68a", fontSize:12, color:"#92400e" }}>
              <strong>Demo:</strong> superadmin@gmail.com / Admin@123
            </div>
          </>
        ) : (
          <>
            {["Name","Phone No"].map(ph => (
              <div className="input-group" key={ph}>
                <span className="input-icon">{ph === "Name" ? "👤" : "📱"}</span>
                <input className="login-input" placeholder={ph} />
              </div>
            ))}
            <div className="input-group">
              <span className="input-icon">🔒</span>
              <input className="login-input" type="password" placeholder="Password" />
            </div>
            <div className="input-group">
              <span className="input-icon">🏷️</span>
              <input className="login-input" value="Employee" disabled style={{ opacity:0.6 }} />
            </div>
            <button className="login-btn" onClick={() => alert("Sign up will connect to /api/users/ endpoint")}>Sign Up →</button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <>
      <style>{styles}</style>
      {currentUser
        ? <MainLayout currentUser={currentUser} onLogout={() => setCurrentUser(null)} />
        : <LoginPage onLogin={setCurrentUser} />
      }
    </>
  );
}