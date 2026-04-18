import "./LoginPage.css";
import { useState } from "react";
import API from "../services/api"
<services />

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