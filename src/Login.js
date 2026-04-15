import React, { useState } from "react";

const DEMO = { email:"ankit@email.com", password:"react123" };

export default function Login() {
  const [email, setEmail]   = useState("");
  const [pass,  setPass]    = useState("");
  const [show,  setShow]    = useState(false);
  const [err,   setErr]     = useState("");
  const [loggedIn, setIn]   = useState(false);
  const [loading, setLoad]  = useState(false);

  const submit = () => {
    setErr("");
    if (!email || !pass) { setErr("Please fill in all fields."); return; }
    setLoad(true);
    setTimeout(() => {
      setLoad(false);
      if (email === DEMO.email && pass === DEMO.password) setIn(true);
      else setErr("Invalid email or password.");
    }, 900);
  };

  const iStyle = (focused) => ({
    width:"100%", padding:"11px 14px", borderRadius:"10px",
    border:`1px solid ${focused ? "rgba(99,102,241,0.6)" : "rgba(255,255,255,0.12)"}`,
    background:"rgba(255,255,255,0.06)", color:"inherit",
    fontFamily:"'DM Sans',sans-serif", fontSize:"14px", outline:"none",
    transition:"border 0.2s", boxSizing:"border-box",
  });

  if (loggedIn) return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"14px", padding:"16px 0", textAlign:"center" }}>
      <div style={{ fontSize:"52px" }}>🎉</div>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"20px" }}>Welcome back!</div>
      <div style={{ fontSize:"13px", opacity:0.6 }}>{email}</div>
      <button onClick={() => { setIn(false); setEmail(""); setPass(""); }} style={{ padding:"9px 24px", borderRadius:"10px", border:"none", background:"#ef4444", color:"#fff", fontWeight:700, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontSize:"13px" }}>
        🚪 Logout
      </button>
    </div>
  );

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:"14px", padding:"4px 0" }}>
      <div style={{ textAlign:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"18px" }}>🔐 Login</div>
      <div style={{ textAlign:"center", fontSize:"12px", opacity:0.45 }}>Demo: ankit@email.com / react123</div>

      <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
        <div>
          <div style={{ fontSize:"11px", opacity:0.5, marginBottom:"5px", textTransform:"uppercase", letterSpacing:"0.06em" }}>Email</div>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="ankit@email.com" type="email" style={iStyle(false)} />
        </div>
        <div>
          <div style={{ fontSize:"11px", opacity:0.5, marginBottom:"5px", textTransform:"uppercase", letterSpacing:"0.06em" }}>Password</div>
          <div style={{ position:"relative" }}>
            <input value={pass} onChange={e => setPass(e.target.value)} onKeyDown={e => e.key==="Enter" && submit()} type={show ? "text" : "password"} placeholder="••••••••" style={{ ...iStyle(false), paddingRight:"42px" }} />
            <button onClick={() => setShow(v=>!v)} style={{ position:"absolute", right:"10px", top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:"16px", opacity:0.5, color:"inherit" }}>{show ? "🙈" : "👁"}</button>
          </div>
        </div>
      </div>

      {err && <div style={{ color:"#fca5a5", fontSize:"12px", textAlign:"center", padding:"6px 10px", borderRadius:"8px", background:"rgba(248,113,113,0.1)", border:"1px solid rgba(248,113,113,0.2)" }}>{err}</div>}

      <button onClick={submit} disabled={loading} style={{ padding:"12px", borderRadius:"12px", border:"none", background:"linear-gradient(135deg,#6366f1,#3b82f6)", color:"#fff", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"15px", cursor:loading?"not-allowed":"pointer", opacity:loading?0.7:1, transition:"all 0.2s" }}>
        {loading ? "Signing in…" : "Sign In →"}
      </button>
    </div>
  );
}
