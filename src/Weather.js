import React, { useState } from "react";

const API_KEY = "ead3b9589364bc8c7c3c30f97b198c68";

export default function Weather() {
  const [city, setCity] = useState("");
  const [data, setData]   = useState(null);
  const [err, setErr]     = useState("");
  const [loading, setLoad]= useState(false);

  const search = async () => {
    if (!city.trim()) { setErr("Enter a city name."); return; }
    setLoad(true); setErr(""); setData(null);
    try {
      const res  = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      const json = await res.json();
      if (json.cod !== 200) throw new Error(json.message);
      setData(json);
    } catch(e) { setErr(e.message); }
    setLoad(false);
  };

  const icon = data ? `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png` : null;

  const iStyle = {
    flex:1, padding:"10px 14px", borderRadius:"10px",
    border:"1px solid rgba(255,255,255,0.15)",
    background:"rgba(255,255,255,0.07)", color:"inherit",
    fontFamily:"'DM Sans',sans-serif", fontSize:"14px", outline:"none",
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
      <div style={{ textAlign:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"14px", opacity:0.5, textTransform:"uppercase", letterSpacing:"0.1em" }}>🌤 Weather</div>

      <div style={{ display:"flex", gap:"8px" }}>
        <input style={iStyle} value={city} onChange={e => setCity(e.target.value)}
          onKeyDown={e => e.key==="Enter" && search()} placeholder="City (e.g. Delhi, Mumbai…)" />
        <button onClick={search} style={{ padding:"10px 16px", borderRadius:"10px", border:"none", background:"#3b82f6", color:"#fff", fontWeight:700, fontSize:"13px", cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>
          {loading ? "…" : "Search"}
        </button>
      </div>

      {err && <div style={{ color:"#fca5a5", fontSize:"12px", textAlign:"center" }}>⚠️ {err}</div>}

      {data && (
        <div style={{ display:"flex", flexDirection:"column", gap:"12px", animation:"fadeUp 0.4s ease" }}>
          {/* Main card */}
          <div style={{ padding:"16px", borderRadius:"12px", background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", display:"flex", alignItems:"center", gap:"12px" }}>
            {icon && <img src={icon} alt="" style={{ width:"52px", height:"52px" }} />}
            <div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"16px" }}>📍 {data.name}, {data.sys.country}</div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"36px", lineHeight:1.1, background:"linear-gradient(135deg,#60a5fa,#a78bfa)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{Math.round(data.main.temp)}°C</div>
              <div style={{ fontSize:"12px", opacity:0.6, textTransform:"capitalize" }}>{data.weather[0].description} · Feels {Math.round(data.main.feels_like)}°C</div>
            </div>
          </div> 

          {/* Stats grid */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px" }}>
            {[
              ["💧 Humidity",   `${data.main.humidity}%`],
              ["💨 Wind",       `${data.wind.speed} m/s`],
              ["🌡 Max/Min",    `${Math.round(data.main.temp_max)}° / ${Math.round(data.main.temp_min)}°`],
              ["🔵 Pressure",   `${data.main.pressure} hPa`],
            ].map(([l,v]) => (
              <div key={l} style={{ padding:"10px 12px", borderRadius:"10px", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ fontSize:"11px", opacity:0.45, marginBottom:"3px" }}>{l}</div>
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"15px" }}>{v}</div>
              </div>
            ))}
          </div>

          {/* Map */}
          <iframe title="map" style={{ borderRadius:"10px", width:"100%", height:"160px", border:"none" }}
            src={`https://maps.google.com/maps?q=${data.coord.lat},${data.coord.lon}&z=12&output=embed`} />
        </div>
      )}
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}
