import { useState, useEffect } from "react";

// P = C + T + D + S
// Demand effects (LKR/kg)
const DEMAND_EFFECTS = { low: -10, normal: 0, high: 25 };
const DEMAND_LABELS = { low: "Low Demand", normal: "Normal", high: "High Demand" };

// Seasonal effects (LKR/kg)
const SEASON_EFFECTS = { harvest: -30, normal: 0, offseason: 40 };
const SEASON_LABELS = { harvest: "Harvest Season", normal: "Normal Season", offseason: "Off Season" };

// Production cost line items (C)
const PROD_ITEMS = [
  { k: "seeds",      label: "Seeds",           placeholder: "e.g. 20", icon: "🌱" },
  { k: "fertilizer", label: "Fertilizer",      placeholder: "e.g. 25", icon: "🧪" },
  { k: "labour",     label: "Labour",           placeholder: "e.g. 30", icon: "👐" },
  { k: "irrigation", label: "Irrigation",       placeholder: "e.g. 10", icon: "💧" },
  { k: "harvesting", label: "Harvesting",       placeholder: "e.g. 10", icon: "🌾" },
  { k: "other",      label: "Other Costs",      placeholder: "e.g. 15", icon: "📦" },
];

// Transport cost factors
const TRANSPORT_FACTORS = [
  { k: "fuel",        label: "Fuel Cost Factor (LKR/km/kg)", placeholder: "e.g. 0.30", icon: "⛽" },
  { k: "storage",     label: "Storage Cost (LKR/kg)",        placeholder: "e.g. 5",    icon: "🏭" },
  { k: "middlemen",   label: "Middlemen Margin (LKR/kg)",    placeholder: "e.g. 10",   icon: "🤝" },
];

const IMPACT_FACTORS = [
  { label: "Transportation", pct: 20, color: "#e67e22" },
  { label: "Demand",         pct: 30, color: "#2980b9" },
  { label: "Season",         pct: 40, color: "#27ae60" },
  { label: "Other",          pct: 10, color: "#95a5a6" },
];

const fmt = (v) => isNaN(v) || !isFinite(v) ? "—" : `${Number(v).toFixed(2)} LKR`;

const baseInputStyle = {
  width: "100%", boxSizing: "border-box", padding: "9px 12px",
  background: "#fff", border: "1px solid #ddd",
  borderRadius: 4, color: "#1a2e1a", fontSize: 14, fontFamily: "inherit",
  outline: "none", transition: "border-color 0.2s",
};

function CostSection({ title, color, items, values, onChange, total, unit = "LKR/kg" }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div style={{
      background: "#fff", border: `1px solid ${color}55`,
      borderRadius: 8, overflow: "hidden", marginBottom: 20,
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
    }}>
      <div
        onClick={() => setCollapsed(p => !p)}
        style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "14px 20px", cursor: "pointer",
          background: `linear-gradient(90deg, ${color}12, #f6faf4)`,
          borderBottom: collapsed ? "none" : `1px solid ${color}25`,
        }}
      >
        <div>
          <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color, fontWeight: "bold" }}>{title}</span>
          <span style={{ marginLeft: 12, fontSize: 11, color: "#999", letterSpacing: "0.1em" }}>{items.length} line items</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "#999", letterSpacing: "0.1em", textTransform: "uppercase" }}>Subtotal</div>
            <div style={{ fontSize: 18, color: total > 0 ? color : "#ccc", fontWeight: "bold" }}>
              {total > 0 ? `${total.toFixed(2)} ${unit}` : "—"}
            </div>
          </div>
          <span style={{ color, fontSize: 16, display: "block", transform: collapsed ? "rotate(-90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▾</span>
        </div>
      </div>

      {!collapsed && (
        <div style={{ padding: "16px 20px 20px", background: "#fff" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
            {items.map(({ k, label, placeholder, icon }) => (
              <div key={k}>
                <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", marginBottom: 6 }}>
                  <span>{icon}</span>{label}
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type="number" min="0" value={values[k]} placeholder={placeholder}
                    onChange={(e) => onChange(k, e.target.value)}
                    style={baseInputStyle}
                    onFocus={e => e.target.style.borderColor = color}
                    onBlur={e => e.target.style.borderColor = "#ddd"}
                  />
                  <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", color: "#bbb", fontSize: 11, pointerEvents: "none" }}>LKR</span>
                </div>
              </div>
            ))}
          </div>

          {total > 0 && (
            <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid #eef5ee" }}>
              <div style={{ fontSize: 11, color: "#aaa", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Cost Distribution</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {items.map(({ k, label, icon }) => {
                  const val = parseFloat(values[k]) || 0;
                  const pct = total > 0 ? (val / total) * 100 : 0;
                  return pct > 0 ? (
                    <div key={k} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 12, width: 18 }}>{icon}</span>
                      <div style={{ flex: 1, height: 5, background: "#eee", borderRadius: 3 }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 3, transition: "width 0.4s" }} />
                      </div>
                      <span style={{ fontSize: 11, color: "#999", width: 36, textAlign: "right" }}>{pct.toFixed(0)}%</span>
                      <span style={{ fontSize: 11, color: "#bbb", width: 80, textAlign: "right" }}>{val.toFixed(2)} LKR</span>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function BigOnionPricing() {
  const initProd  = Object.fromEntries(PROD_ITEMS.map(i => [i.k, ""]));
  const initTrans = Object.fromEntries(TRANSPORT_FACTORS.map(i => [i.k, ""]));

  const [prod,   setProd]   = useState(initProd);
  const [trans,  setTrans]  = useState(initTrans);
  const [dist,   setDist]   = useState("");          // km
  const [demand, setDemand] = useState("normal");
  const [season, setSeason] = useState("normal");
  const [profitMargin, setProfitMargin] = useState("20");
  const [activeTab, setActiveTab] = useState("basic");
  const [results, setResults] = useState(null);
  const [animate, setAnimate] = useState(false);

  // Totals
  const C = PROD_ITEMS.reduce((s, { k }) => s + (parseFloat(prod[k]) || 0), 0);
  const fuelFactor = parseFloat(trans.fuel) || 0;
  const storageCost = parseFloat(trans.storage) || 0;
  const middlemenCost = parseFloat(trans.middlemen) || 0;
  const distKm = parseFloat(dist) || 0;
  const T = distKm * fuelFactor + storageCost + middlemenCost;
  const D = DEMAND_EFFECTS[demand];
  const S = SEASON_EFFECTS[season];

  useEffect(() => {
    if (C === 0) { setResults(null); return; }
    const basePrice = C + T + D + S;
    const margin = parseFloat(profitMargin) / 100 || 0;
    const sellingPrice = basePrice * (1 + margin);
    const profitPerKg = sellingPrice - C - T;
    setResults({ C, T, D, S, basePrice, sellingPrice, profitPerKg, margin });
    setAnimate(true);
    setTimeout(() => setAnimate(false), 500);
  }, [prod, trans, dist, demand, season, profitMargin, C, T, D, S]);

  const demandColor = { low: "#3498db", normal: "#27ae60", high: "#e74c3c" };
  const seasonColor = { harvest: "#27ae60", normal: "#f39c12", offseason: "#e74c3c" };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f4f7f4",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#1a2e1a",
      padding: 0, position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, background: "radial-gradient(ellipse at 20% 10%, rgba(39,174,96,0.07) 0%, transparent 55%), radial-gradient(ellipse at 80% 90%, rgba(230,126,34,0.05) 0%, transparent 55%)" }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 960, margin: "0 auto", padding: "40px 20px 80px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <div style={{ fontSize: 52, marginBottom: 8 }}>🧅</div>
          <h1 style={{
            fontSize: "clamp(24px, 5vw, 44px)", fontWeight: "normal", letterSpacing: "0.08em",
            color: "#1e6b1e", margin: "0 0 8px", textTransform: "uppercase",
          }}>Big Onion Pricing Engine</h1>
          <p style={{ color: "#4a7a4a", fontSize: 14, letterSpacing: "0.15em", textTransform: "uppercase", margin: 0 }}>
            Sri Lanka Market · Cost & Price Calculator · LKR/kg
          </p>
          <div style={{ width: 140, height: 1, background: "linear-gradient(90deg, transparent, #27ae60, transparent)", margin: "18px auto 0" }} />
          {/* Formula banner */}
          <div style={{ display: "inline-block", marginTop: 16, padding: "10px 22px", background: "#fff", border: "1px solid #b8ddb8", borderRadius: 6, fontFamily: "monospace", fontSize: 13, color: "#555" }}>
            P = C + T + D + S &nbsp;|&nbsp; <span style={{ color: "#888", fontSize: 11 }}>Production + Transport + Demand + Season</span>
          </div>
        </div>

        

        {/* Production Cost (C) */}
        <CostSection
          title="Production Cost (C)"
          color="#27ae60"
          items={PROD_ITEMS}
          values={prod}
          onChange={(k, v) => setProd(p => ({ ...p, [k]: v }))}
          total={C}
        />

        {/* Transportation Cost (T) */}
        <div style={{
          background: "#fff", border: "1px solid #e67e2255",
          borderRadius: 8, overflow: "hidden", marginBottom: 20,
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>
          <div style={{
            padding: "14px 20px",
            background: "linear-gradient(90deg, #e67e2212, #f6faf4)",
            borderBottom: "1px solid #e67e2225",
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <div>
              <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#e67e22", fontWeight: "bold" }}>Transportation Cost (T)</span>
              <span style={{ marginLeft: 12, fontSize: 11, color: "#999" }}>T = Distance × Fuel Factor + Storage + Middlemen</span>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "#999", textTransform: "uppercase", letterSpacing: "0.1em" }}>Subtotal</div>
              <div style={{ fontSize: 18, color: T > 0 ? "#e67e22" : "#ccc", fontWeight: "bold" }}>
                {T > 0 ? `${T.toFixed(2)} LKR/kg` : "—"}
              </div>
            </div>
          </div>
          <div style={{ padding: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
              {/* Distance */}
              <div>
                <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", marginBottom: 6 }}>
                  🚚 Distance to Market (km)
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type="number" min="0" value={dist} placeholder="e.g. 150"
                    onChange={e => setDist(e.target.value)}
                    style={baseInputStyle}
                    onFocus={e => e.target.style.borderColor = "#e67e22"}
                    onBlur={e => e.target.style.borderColor = "#ddd"}
                  />
                  <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", color: "#bbb", fontSize: 11, pointerEvents: "none" }}>km</span>
                </div>
                {distKm > 0 && fuelFactor > 0 && (
                  <div style={{ fontSize: 11, color: "#aaa", marginTop: 4 }}>
                    Fuel cost: {distKm} × {fuelFactor} = {(distKm * fuelFactor).toFixed(2)} LKR/kg
                  </div>
                )}
              </div>
              {TRANSPORT_FACTORS.map(({ k, label, placeholder, icon }) => (
                <div key={k}>
                  <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", marginBottom: 6 }}>
                    <span>{icon}</span>{label}
                  </label>
                  <div style={{ position: "relative" }}>
                    <input
                      type="number" min="0" value={trans[k]} placeholder={placeholder}
                      onChange={e => setTrans(p => ({ ...p, [k]: e.target.value }))}
                      style={baseInputStyle}
                      onFocus={e => e.target.style.borderColor = "#e67e22"}
                      onBlur={e => e.target.style.borderColor = "#ddd"}
                    />
                    <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", color: "#bbb", fontSize: 11, pointerEvents: "none" }}>LKR</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Demand Factor (D) */}
        <div style={{
          background: "#fff", border: "1px solid #2980b955",
          borderRadius: 8, padding: "20px 24px", marginBottom: 20,
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>
          <div style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#2980b9", fontWeight: "bold", marginBottom: 14 }}>
            Demand Factor (D)
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {Object.entries(DEMAND_LABELS).map(([k, label]) => (
              <button key={k} onClick={() => setDemand(k)} style={{
                padding: "10px 20px", border: "1px solid",
                borderColor: demand === k ? demandColor[k] : "#ddd",
                borderRadius: 20, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
                background: demand === k ? demandColor[k] : "#fff",
                color: demand === k ? "#fff" : "#777",
                transition: "all 0.2s",
              }}>
                {label}
                <span style={{ marginLeft: 8, fontSize: 11, opacity: 0.85 }}>
                  {DEMAND_EFFECTS[k] >= 0 ? `+${DEMAND_EFFECTS[k]}` : DEMAND_EFFECTS[k]} LKR/kg
                </span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: "#aaa", fontFamily: "monospace" }}>
            D = {DEMAND_EFFECTS[demand] >= 0 ? "+" : ""}{DEMAND_EFFECTS[demand]} LKR/kg &nbsp;·&nbsp; {
              demand === "high" ? "Festival or peak demand period" :
              demand === "low"  ? "Post-harvest surplus, low market activity" :
              "Regular market conditions"
            }
          </div>
        </div>

        {/* Seasonal Factor (S) */}
        <div style={{
          background: "#fff", border: "1px solid #8e44ad55",
          borderRadius: 8, padding: "20px 24px", marginBottom: 28,
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>
          <div style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#8e44ad", fontWeight: "bold", marginBottom: 14 }}>
            Seasonal Factor (S)
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {Object.entries(SEASON_LABELS).map(([k, label]) => (
              <button key={k} onClick={() => setSeason(k)} style={{
                padding: "10px 20px", border: "1px solid",
                borderColor: season === k ? seasonColor[k] : "#ddd",
                borderRadius: 20, cursor: "pointer", fontFamily: "inherit", fontSize: 13,
                background: season === k ? seasonColor[k] : "#fff",
                color: season === k ? "#fff" : "#777",
                transition: "all 0.2s",
              }}>
                {label}
                <span style={{ marginLeft: 8, fontSize: 11, opacity: 0.85 }}>
                  {SEASON_EFFECTS[k] >= 0 ? `+${SEASON_EFFECTS[k]}` : SEASON_EFFECTS[k]} LKR/kg
                </span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: "#aaa", fontFamily: "monospace" }}>
            S = {SEASON_EFFECTS[season] >= 0 ? "+" : ""}{SEASON_EFFECTS[season]} LKR/kg &nbsp;·&nbsp; {
              season === "harvest"   ? "Peak harvest — high supply, lower price" :
              season === "offseason" ? "Off-season — low supply, price rises" :
              "Normal seasonal conditions"
            }
          </div>
        </div>

        {/* Profit Margin */}
        <div style={{
          background: "#fff8f4", border: "1px solid #e8d8cc",
          borderRadius: 8, padding: "20px 24px", marginBottom: 28,
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap",
        }}>
          <div style={{ flex: "1 1 200px" }}>
            <label style={{ display: "block", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888", marginBottom: 6 }}>
              📈 Target Profit Margin (%)
            </label>
            <div style={{ position: "relative", maxWidth: 200 }}>
              <input
                type="number" min="0" max="100" value={profitMargin} placeholder="e.g. 20"
                onChange={e => setProfitMargin(e.target.value)}
                style={{ ...baseInputStyle, paddingRight: 28 }}
                onFocus={e => e.target.style.borderColor = "#27ae60"}
                onBlur={e => e.target.style.borderColor = "#ddd"}
              />
              <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", color: "#aaa", pointerEvents: "none" }}>%</span>
            </div>
          </div>
          <div style={{ fontSize: 12, color: "#aaa", fontFamily: "monospace" }}>
            Selling Price = Base Price × (1 + margin%)
          </div>
        </div>

        {/* Cost Summary Banner */}
        {C > 0 && (
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16,
            background: "#f0faf4", border: "1px solid #b8ddb8",
            borderRadius: 8, padding: "16px 24px", marginBottom: 28,
            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          }}>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {[
                ["Production (C)", C, "#27ae60"],
                ["Transport (T)", T, "#e67e22"],
                ["Demand (D)", D, "#2980b9"],
                ["Season (S)", S, "#8e44ad"],
              ].map(([l, v, c], i, arr) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: i < arr.length - 1 ? 0 : 0 }}>
                  <div>
                    <div style={{ fontSize: 11, color: "#999", letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</div>
                    <div style={{ fontSize: 17, color: c, fontWeight: "bold" }}>
                      {v >= 0 ? "" : ""}{v.toFixed(2)} LKR
                    </div>
                  </div>
                  {i < arr.length - 1 && <span style={{ color: "#ccc", fontSize: 20, marginLeft: 16, marginRight: 8 }}>+</span>}
                </div>
              ))}
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "#999", letterSpacing: "0.15em", textTransform: "uppercase" }}>Base Market Price</div>
              <div style={{ fontSize: 28, color: "#1e6b1e", fontWeight: "bold" }}>{(C + T + D + S).toFixed(2)} LKR/kg</div>
            </div>
          </div>
        )}

        {/* RESULTS */}
        {results && (
          <div style={{ opacity: animate ? 0 : 1, transform: animate ? "translateY(8px)" : "translateY(0)", transition: "all 0.45s" }}>

            {/* Key metrics */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: 14, marginBottom: 22 }}>
              {[
                { label: "Production Cost / kg",  value: `${results.C.toFixed(2)} LKR`,             accent: false },
                { label: "Transport Cost / kg",   value: `${results.T.toFixed(2)} LKR`,             accent: false },
                { label: "Base Market Price",     value: `${results.basePrice.toFixed(2)} LKR`,     accent: false },
                { label: "Recommended Sell Price",value: `${results.sellingPrice.toFixed(2)} LKR`,  accent: true  },
              ].map(({ label, value, accent }) => (
                <div key={label} style={{
                  background: accent ? "#1e6b1e" : "#fff",
                  border: `1px solid ${accent ? "#1e6b1e" : "#d8e8d8"}`,
                  borderRadius: 8, padding: "18px 22px",
                  boxShadow: accent ? "0 4px 14px rgba(30,107,30,0.25)" : "0 1px 4px rgba(0,0,0,0.06)",
                }}>
                  <div style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: accent ? "rgba(255,255,255,0.7)" : "#999", marginBottom: 8 }}>{label}</div>
                  <div style={{ fontSize: 22, fontWeight: "bold", color: accent ? "#fff" : "#1a2e1a" }}>{value}</div>
                </div>
              ))}
            </div>

            {/* Calculation Breakdown */}
            <div style={{ background: "#fff", border: "1px solid #d8e8d8", borderRadius: 8, padding: "22px 26px", marginBottom: 22, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <h3 style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#27ae60", margin: "0 0 16px" }}>Price Calculation Breakdown</h3>
              <div style={{ fontFamily: "monospace", fontSize: 14, lineHeight: 2, color: "#555" }}>
                <div>C (Production)  = <span style={{ color: "#27ae60", fontWeight: "bold" }}>{results.C.toFixed(2)} LKR/kg</span></div>
                <div>T (Transport)   = <span style={{ color: "#e67e22", fontWeight: "bold" }}>{results.T.toFixed(2)} LKR/kg</span></div>
                <div>D (Demand)      = <span style={{ color: "#2980b9", fontWeight: "bold" }}>{results.D >= 0 ? "+" : ""}{results.D.toFixed(2)} LKR/kg</span> &nbsp;<span style={{ fontSize: 12, color: "#aaa" }}>({DEMAND_LABELS[demand]})</span></div>
                <div>S (Season)      = <span style={{ color: "#8e44ad", fontWeight: "bold" }}>{results.S >= 0 ? "+" : ""}{results.S.toFixed(2)} LKR/kg</span> &nbsp;<span style={{ fontSize: 12, color: "#aaa" }}>({SEASON_LABELS[season]})</span></div>
                <div style={{ borderTop: "1px solid #eee", marginTop: 8, paddingTop: 8 }}>
                  P = C + T + D + S = <span style={{ color: "#1e6b1e", fontWeight: "bold", fontSize: 16 }}>{results.basePrice.toFixed(2)} LKR/kg</span>
                </div>
                <div style={{ color: "#888", fontSize: 12 }}>
                  Sell Price = {results.basePrice.toFixed(2)} × (1 + {(results.margin * 100).toFixed(0)}%) = <span style={{ color: "#1e6b1e", fontWeight: "bold" }}>{results.sellingPrice.toFixed(2)} LKR/kg</span>
                </div>
              </div>
            </div>

            
          </div>
        )}

        {!results && (
          <div style={{ textAlign: "center", padding: "40px", color: "#ccc", fontSize: 14, letterSpacing: "0.1em" }}>
            Enter your production costs above to generate the price analysis
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 40, fontSize: 11, color: "#bbb", letterSpacing: "0.15em", textTransform: "uppercase" }}>
          Big Onion Pricing System · Sri Lanka Market Analysis · P = C + T + D + S
        </div>
      </div>
    </div>
  );
}