import { useState, useEffect, useRef } from "react";

const BLUE = "#0EA5E9";
const DEEP = "#0369A1";
const LIGHT = "#E0F2FE";
const WATER2 = "#38BDF8";
const BG = "#F0F9FF";
const DARK = "#0C1A2E";
const GRAY = "#64748B";
const SUCCESS = "#10B981";
const WARN = "#F59E0B";
const DANGER = "#EF4444";

const tabs = [
  { id: "customer", label: "👤 Customer", emoji: "👤" },
  { id: "supplier", label: "🏭 Supplier", emoji: "🏭" },
  { id: "business", label: "💼 Business", emoji: "💼" },
  { id: "ai", label: "🤖 AI Features", emoji: "🤖" },
  { id: "unique", label: "⭐ Unique", emoji: "⭐" },
];

// Water Level Prediction Demo
function WaterLevelDemo() {
  const [dailyUsage, setDailyUsage] = useState(20);
  const [currentLevel, setCurrentLevel] = useState(60);
  const [ordered, setOrdered] = useState(false);
  const daysLeft = Math.floor(currentLevel / dailyUsage);
  const pct = Math.min(100, (currentLevel / 200) * 100);
  const urgency = daysLeft <= 1 ? DANGER : daysLeft <= 3 ? WARN : SUCCESS;
  const urgencyLabel = daysLeft <= 1 ? "🚨 Critical!" : daysLeft <= 3 ? "⚠️ Low Stock" : "✅ Sufficient";

  return (
    <div style={{ background: "#fff", borderRadius: 20, padding: 28, boxShadow: "0 4px 24px #0ea5e920", border: `1.5px solid ${LIGHT}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <span style={{ fontSize: 28 }}>💧</span>
        <div>
          <div style={{ fontWeight: 800, fontSize: 18, color: DARK }}>Water Level Predictor</div>
          <div style={{ color: GRAY, fontSize: 13 }}>AI-powered consumption tracking</div>
        </div>
        <span style={{ marginLeft: "auto", background: urgency + "20", color: urgency, borderRadius: 99, padding: "4px 12px", fontSize: 13, fontWeight: 700 }}>{urgencyLabel}</span>
      </div>

      {/* Tank Visual */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
        <div style={{ position: "relative", width: 100, height: 160, borderRadius: "8px 8px 14px 14px", border: `3px solid ${DEEP}`, overflow: "hidden", background: "#e0f2fe" }}>
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            height: `${pct}%`,
            background: `linear-gradient(180deg, ${WATER2} 0%, ${BLUE} 100%)`,
            transition: "height 0.8s ease",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: "rgba(255,255,255,0.35)", borderRadius: "50%" }} />
          </div>
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, transform: "translateY(-50%)", textAlign: "center", fontWeight: 800, fontSize: 22, color: pct > 50 ? "#fff" : DEEP, zIndex: 2 }}>
            {currentLevel}L
          </div>
        </div>
        <div style={{ marginLeft: 20, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
          <Stat label="Remaining" val={`${currentLevel}L`} />
          <Stat label="Daily Use" val={`${dailyUsage}L/day`} />
          <Stat label="Days Left" val={`${daysLeft} days`} color={urgency} />
        </div>
      </div>

      {/* Sliders */}
      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: GRAY, display: "block", marginBottom: 6 }}>Daily Usage: <span style={{ color: BLUE }}>{dailyUsage}L</span></label>
        <input type="range" min={5} max={50} value={dailyUsage} onChange={e => setDailyUsage(+e.target.value)}
          style={{ width: "100%", accentColor: BLUE }} />
      </div>
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: GRAY, display: "block", marginBottom: 6 }}>Current Stock: <span style={{ color: BLUE }}>{currentLevel}L</span></label>
        <input type="range" min={0} max={200} step={5} value={currentLevel} onChange={e => setCurrentLevel(+e.target.value)}
          style={{ width: "100%", accentColor: BLUE }} />
      </div>

      {/* Prediction Box */}
      {daysLeft <= 3 && !ordered && (
        <div style={{ background: `${urgency}12`, border: `1.5px solid ${urgency}40`, borderRadius: 14, padding: "14px 18px", marginBottom: 16 }}>
          <div style={{ fontWeight: 700, color: urgency, marginBottom: 4, fontSize: 15 }}>
            {daysLeft <= 1 ? "🚨 पानी आज खत्म हो सकता है!" : `⚠️ पानी ${daysLeft} दिन में खत्म होगा`}
          </div>
          <div style={{ color: GRAY, fontSize: 13 }}>क्या आप अभी 20L के 5 जार ऑर्डर करना चाहते हैं?</div>
          <button onClick={() => setOrdered(true)} style={{
            marginTop: 12, background: urgency, color: "#fff", border: "none", borderRadius: 99, padding: "10px 24px",
            fontWeight: 700, cursor: "pointer", fontSize: 14, width: "100%"
          }}>🛒 अभी ऑर्डर करें — ₹150</button>
        </div>
      )}
      {ordered && (
        <div style={{ background: "#d1fae5", border: "1.5px solid #10b98140", borderRadius: 14, padding: "14px 18px", textAlign: "center" }}>
          <div style={{ fontSize: 28 }}>✅</div>
          <div style={{ fontWeight: 700, color: SUCCESS }}>ऑर्डर हो गया! कल सुबह 8 बजे डिलीवरी</div>
          <button onClick={() => setOrdered(false)} style={{ marginTop: 8, background: "none", border: "none", color: GRAY, cursor: "pointer", fontSize: 13 }}>Reset demo</button>
        </div>
      )}
      {daysLeft > 3 && (
        <div style={{ background: "#f0fdf4", border: "1.5px solid #10b98140", borderRadius: 14, padding: "14px 18px", textAlign: "center", color: SUCCESS, fontWeight: 600 }}>
          ✅ पर्याप्त पानी है — अनुमानित {daysLeft} दिन चलेगा
        </div>
      )}
    </div>
  );
}

function Stat({ label, val, color }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: GRAY, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: color || DARK }}>{val}</div>
    </div>
  );
}

// Live Tracking Demo
function LiveTrackingDemo() {
  const [step, setStep] = useState(0);
  const steps = [
    { icon: "✅", label: "ऑर्डर कन्फर्म", time: "8:00 AM", done: true },
    { icon: "🏭", label: "वेयरहाउस से निकला", time: "8:45 AM", done: true },
    { icon: "🚴", label: "आपके पास आ रहा है", time: "9:10 AM", active: true },
    { icon: "📍", label: "500m दूर है", time: "9:22 AM" },
    { icon: "🏠", label: "डिलीवर हो गया", time: "9:25 AM" },
  ];
  useEffect(() => {
    const t = setInterval(() => setStep(s => (s + 1) % steps.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 2px 16px #0ea5e915", border: `1.5px solid ${LIGHT}` }}>
      <div style={{ fontWeight: 700, color: DARK, marginBottom: 4 }}>📍 Live Delivery Tracking</div>
      <div style={{ color: GRAY, fontSize: 12, marginBottom: 16 }}>Real-time order status</div>
      {steps.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, opacity: i > step + 1 ? 0.3 : 1, transition: "opacity 0.5s" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: i <= step ? BLUE : LIGHT, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0, transition: "background 0.5s" }}>{s.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: i === step ? 700 : 500, color: i <= step ? DARK : GRAY, fontSize: 14 }}>{s.label}</div>
            <div style={{ fontSize: 12, color: GRAY }}>{s.time}</div>
          </div>
          {i <= step && <span style={{ color: SUCCESS, fontWeight: 700, fontSize: 12 }}>✓</span>}
          {i === step + 1 && <span style={{ width: 8, height: 8, borderRadius: "50%", background: BLUE, display: "inline-block", animation: "pulse 1s infinite" }} />}
        </div>
      ))}
    </div>
  );
}

// Route Optimization
function RouteDemo() {
  const stops = [
    { name: "Warehouse", x: 10, y: 70, done: true },
    { name: "A-12 Shastri Nagar", x: 30, y: 30, done: true },
    { name: "B-7 Gandhi Road", x: 55, y: 20, done: false },
    { name: "C-3 Nehru Colony", x: 75, y: 45, done: false },
    { name: "D-1 Vikas Marg", x: 88, y: 75, done: false },
  ];
  return (
    <div style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 2px 16px #0ea5e915", border: `1.5px solid ${LIGHT}` }}>
      <div style={{ fontWeight: 700, color: DARK, marginBottom: 4 }}>🗺️ Smart Route Optimization</div>
      <div style={{ color: GRAY, fontSize: 12, marginBottom: 12 }}>AI-optimized shortest delivery path</div>
      <svg viewBox="0 0 100 100" style={{ width: "100%", height: 140, background: "#f8fafc", borderRadius: 12 }}>
        {/* Road lines */}
        {stops.slice(0, -1).map((s, i) => (
          <line key={i} x1={s.x} y1={s.y} x2={stops[i + 1].x} y2={stops[i + 1].y}
            stroke={i < 1 ? SUCCESS : BLUE} strokeWidth="1.5" strokeDasharray={i < 1 ? "0" : "3,2"} />
        ))}
        {stops.map((s, i) => (
          <g key={i}>
            <circle cx={s.x} cy={s.y} r={i === 0 ? 5 : 4} fill={s.done ? SUCCESS : BLUE} />
            <text x={s.x} y={s.y - 7} textAnchor="middle" fontSize="4" fill={DARK}>{i === 0 ? "🏭" : `S${i}`}</text>
          </g>
        ))}
      </svg>
      <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: BLUE }}>12.4 km</div>
          <div style={{ fontSize: 11, color: GRAY }}>Optimized Route</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: SUCCESS }}>34 min</div>
          <div style={{ fontSize: 11, color: GRAY }}>Saved 18 min</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: WARN }}>4 stops</div>
          <div style={{ fontSize: 11, color: GRAY }}>Today</div>
        </div>
      </div>
    </div>
  );
}

// Analytics
function AnalyticsDemo() {
  const data = [
    { day: "Mon", val: 42 }, { day: "Tue", val: 58 }, { day: "Wed", val: 51 },
    { day: "Thu", val: 73 }, { day: "Fri", val: 68 }, { day: "Sat", val: 90 }, { day: "Sun", val: 45 },
  ];
  const max = Math.max(...data.map(d => d.val));
  return (
    <div style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 2px 16px #0ea5e915", border: `1.5px solid ${LIGHT}` }}>
      <div style={{ fontWeight: 700, color: DARK, marginBottom: 4 }}>📊 Weekly Analytics</div>
      <div style={{ color: GRAY, fontSize: 12, marginBottom: 16 }}>Deliveries this week</div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 80 }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{ width: "100%", background: i === 5 ? BLUE : LIGHT, borderRadius: "4px 4px 0 0", height: `${(d.val / max) * 70}px`, transition: "height 0.5s" }} />
            <div style={{ fontSize: 10, color: GRAY }}>{d.day}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        {[["₹18,450", "Revenue"], ["427", "Orders"], ["98%", "On-Time"]].map(([v, l]) => (
          <div key={l} style={{ background: BG, borderRadius: 10, padding: "10px 8px", textAlign: "center" }}>
            <div style={{ fontWeight: 800, color: BLUE, fontSize: 16 }}>{v}</div>
            <div style={{ fontSize: 11, color: GRAY }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Wallet Demo
function WalletDemo() {
  const [bal, setBal] = useState(250);
  const txns = [
    { label: "Order #1042 - 5 Jars", amt: -75, date: "Today 9:00 AM" },
    { label: "Referral Bonus - Ravi", amt: +50, date: "Yesterday" },
    { label: "Recharge", amt: +200, date: "Jun 5" },
    { label: "Order #1039 - 3 Jars", amt: -45, date: "Jun 4" },
  ];
  return (
    <div style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 2px 16px #0ea5e915", border: `1.5px solid ${LIGHT}` }}>
      <div style={{ fontWeight: 700, color: DARK, marginBottom: 12 }}>💰 Wallet System</div>
      <div style={{ background: `linear-gradient(135deg, ${DEEP}, ${WATER2})`, borderRadius: 14, padding: "18px 20px", color: "#fff", marginBottom: 16 }}>
        <div style={{ fontSize: 12, opacity: 0.8 }}>Available Balance</div>
        <div style={{ fontSize: 36, fontWeight: 900 }}>₹{bal}</div>
        <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
          <button onClick={() => setBal(b => b + 100)} style={{ flex: 1, background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 8, color: "#fff", padding: "8px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>+ Add Money</button>
          <button style={{ flex: 1, background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 8, color: "#fff", padding: "8px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>🎁 Rewards</button>
        </div>
      </div>
      {txns.map((t, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < txns.length - 1 ? "1px solid #f1f5f9" : "none" }}>
          <div>
            <div style={{ fontWeight: 600, color: DARK, fontSize: 13 }}>{t.label}</div>
            <div style={{ color: GRAY, fontSize: 11 }}>{t.date}</div>
          </div>
          <span style={{ fontWeight: 700, color: t.amt > 0 ? SUCCESS : DANGER, fontSize: 14 }}>{t.amt > 0 ? "+" : ""}₹{Math.abs(t.amt)}</span>
        </div>
      ))}
    </div>
  );
}

// AI Churn Prediction
function ChurnDemo() {
  const customers = [
    { name: "Ramesh Kumar", risk: 87, last: "12 days ago", orders: 2 },
    { name: "Priya Sharma", risk: 62, last: "7 days ago", orders: 4 },
    { name: "Arun Singh", risk: 23, last: "2 days ago", orders: 11 },
  ];
  return (
    <div style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 2px 16px #0ea5e915", border: `1.5px solid ${LIGHT}` }}>
      <div style={{ fontWeight: 700, color: DARK, marginBottom: 4 }}>🤖 Customer Churn Prediction</div>
      <div style={{ color: GRAY, fontSize: 12, marginBottom: 16 }}>AI identifies at-risk customers</div>
      {customers.map((c, i) => {
        const col = c.risk > 70 ? DANGER : c.risk > 40 ? WARN : SUCCESS;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < customers.length - 1 ? "1px solid #f1f5f9" : "none" }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: LIGHT, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: BLUE }}>{c.name[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, color: DARK, fontSize: 13 }}>{c.name}</div>
              <div style={{ fontSize: 11, color: GRAY }}>Last order: {c.last}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 800, color: col, fontSize: 15 }}>{c.risk}%</div>
              <div style={{ fontSize: 10, color: GRAY }}>churn risk</div>
            </div>
          </div>
        );
      })}
      <button style={{ marginTop: 14, width: "100%", background: BLUE, color: "#fff", border: "none", borderRadius: 10, padding: "10px", fontWeight: 700, cursor: "pointer", fontSize: 13 }}>📱 Send Retention Offers</button>
    </div>
  );
}

// Features data
const featureSections = {
  customer: {
    title: "Customer Features",
    color: BLUE,
    features: [
      { icon: "📍", name: "Live Delivery Tracking", desc: "Real-time map view, delivery boy location, ETA updates", status: "High Priority", demo: <LiveTrackingDemo /> },
      { icon: "⏰", name: "Scheduled Delivery", desc: "सुबह 7-9 या शाम 5-7 बजे का टाइम स्लॉट चुनें", status: "High Priority" },
      { icon: "🔄", name: "Auto-Reorder", desc: "पानी खत्म होने से पहले automatically order हो जाए", status: "Medium" },
      { icon: "👨‍👩‍👧", name: "Family Members", desc: "एक account में 5 तक family members जोड़ें, अलग-अलग addresses", status: "Medium" },
      { icon: "🎁", name: "Referral Program", desc: "दोस्त जोड़ो → ₹50 wallet credit पाओ + दोस्त को 10% discount", status: "Medium" },
      { icon: "⭐", name: "Delivery Boy Rating", desc: "5-star rating + tip option, feedback to management", status: "Low" },
    ]
  },
  supplier: {
    title: "Supplier Features",
    color: "#7C3AED",
    features: [
      { icon: "🗺️", name: "Smart Route Optimization", desc: "AI से सबसे छोटा रूट, fuel बचाओ, समय बचाओ", status: "High Priority", demo: <RouteDemo /> },
      { icon: "📦", name: "Empty Bottle Tracking", desc: "कितनी बोतलें गई, कितनी वापस आईं — real-time count", status: "High Priority" },
      { icon: "👨‍💼", name: "Delivery Boy Management", desc: "Attendance, performance, earnings, route assignment", status: "Medium" },
      { icon: "⛽", name: "Fuel Expense Tracking", desc: "Daily fuel log, km tracking, expense reports", status: "Medium" },
      { icon: "📊", name: "Analytics Dashboard", desc: "Daily/Weekly/Monthly sales, revenue, trends", status: "High Priority", demo: <AnalyticsDemo /> },
      { icon: "📈", name: "Demand Forecasting", desc: "AI predicts कितना stock चाहिए अगले हफ्ते", status: "Low" },
    ]
  },
  business: {
    title: "Business Features",
    color: "#059669",
    features: [
      { icon: "💰", name: "Wallet System", desc: "Prepaid wallet, cashback, instant recharge, transaction history", status: "High Priority", demo: <WalletDemo /> },
      { icon: "🎟️", name: "Coupons & Discounts", desc: "First order free, bulk discount, festival offers, loyalty points", status: "Medium" },
      { icon: "🏢", name: "Corporate Orders", desc: "Office bulk orders, monthly invoicing, GST billing, dedicated support", status: "High Priority" },
      { icon: "🏠", name: "Society Management", desc: "एक Society के सभी orders एक जगह manage करो", status: "Medium" },
      { icon: "📑", name: "GST Invoice", desc: "Auto-generated GST invoice, PDF download, email, Tally export", status: "High Priority" },
    ]
  },
  ai: {
    title: "AI Features",
    color: "#DC2626",
    features: [
      { icon: "🤖", name: "AI Water Requirement Prediction", desc: "Family size + season + past usage से predict करो", status: "Future" },
      { icon: "🤖", name: "Customer Churn Prediction", desc: "जो customer छोड़ने वाला हो उसे पहले से offer भेजो", status: "Future", demo: <ChurnDemo /> },
      { icon: "🤖", name: "Smart Delivery Suggestions", desc: "Traffic + weather + priority से automatic schedule बनाओ", status: "Future" },
    ]
  },
  unique: {
    title: "⭐ Unique Feature — Water Level Predictor",
    color: BLUE,
    features: [],
    uniqueDemo: true,
  }
};

const statusColor = { "High Priority": BLUE, "Medium": WARN, "Low": GRAY, "Future": "#7C3AED" };

function FeatureCard({ feature, accent }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ background: "#fff", borderRadius: 14, padding: "14px 18px", border: `1.5px solid ${open ? accent : "#e8f4fd"}`, marginBottom: 10, cursor: "pointer", transition: "border 0.2s" }}
      onClick={() => setOpen(o => !o)}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 24 }}>{feature.icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, color: DARK, fontSize: 14 }}>{feature.name}</div>
          <div style={{ color: GRAY, fontSize: 12 }}>{feature.desc}</div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ background: statusColor[feature.status] + "18", color: statusColor[feature.status], borderRadius: 99, padding: "3px 10px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>{feature.status}</span>
          <span style={{ color: GRAY, fontSize: 14 }}>{open ? "▲" : "▼"}</span>
        </div>
      </div>
      {open && feature.demo && (
        <div style={{ marginTop: 16 }} onClick={e => e.stopPropagation()}>
          {feature.demo}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("unique");

  const section = featureSections[activeTab];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: BG, minHeight: "100vh", color: DARK }}>
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.3)} }
        @keyframes wave { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        * { box-sizing: border-box; }
        input[type=range] { height: 4px; }
        ::-webkit-scrollbar { width: 4px } ::-webkit-scrollbar-thumb { background: ${LIGHT}; border-radius: 99px }
      `}</style>

      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg, ${DEEP} 0%, ${BLUE} 60%, ${WATER2} 100%)`, padding: "32px 20px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0.07 }}>
          <svg viewBox="0 0 400 100" style={{ width: "200%", height: "100%", animation: "wave 8s linear infinite" }}>
            <path d="M0,50 Q50,20 100,50 Q150,80 200,50 Q250,20 300,50 Q350,80 400,50 Q450,20 500,50 Q550,80 600,50 Q650,20 700,50 Q750,80 800,50 L800,100 L0,100 Z" fill="white" />
          </svg>
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 48, marginBottom: 4 }}>💧</div>
          <h1 style={{ color: "#fff", margin: 0, fontSize: 24, fontWeight: 900, letterSpacing: -0.5 }}>JalSeva Pro</h1>
          <p style={{ color: "rgba(255,255,255,0.85)", margin: "6px 0 0", fontSize: 14 }}>Complete Water Delivery Platform — Feature Roadmap</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", overflowX: "auto", gap: 8, padding: "14px 16px", background: "#fff", borderBottom: "1px solid #e8f4fd" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            flexShrink: 0, border: "none", borderRadius: 99, padding: "8px 16px",
            background: activeTab === t.id ? BLUE : BG,
            color: activeTab === t.id ? "#fff" : GRAY,
            fontWeight: activeTab === t.id ? 700 : 500,
            cursor: "pointer", fontSize: 13, transition: "all 0.2s"
          }}>{t.label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "16px", maxWidth: 680, margin: "0 auto" }}>
        <h2 style={{ fontWeight: 900, color: DARK, fontSize: 20, marginBottom: 16 }}>{section.title}</h2>

        {activeTab === "unique" ? (
          <div>
            <div style={{ background: `linear-gradient(135deg, ${BLUE}10, ${WATER2}20)`, borderRadius: 16, padding: "16px 18px", marginBottom: 20, border: `1.5px solid ${BLUE}30` }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: BLUE, marginBottom: 6 }}>🌟 Market-Differentiating Feature</div>
              <p style={{ color: GRAY, margin: 0, fontSize: 13, lineHeight: 1.6 }}>
                यह feature किसी भी water delivery app में नहीं है। Customer अपना daily usage set करता है, ऐप AI से predict करता है — और सही वक्त पर remind करता है।
              </p>
            </div>
            <WaterLevelDemo />
            <div style={{ marginTop: 16, background: "#fff", borderRadius: 14, padding: 18, border: `1.5px solid ${LIGHT}` }}>
              <div style={{ fontWeight: 700, color: DARK, marginBottom: 12 }}>यह feature क्यों काम करेगा?</div>
              {[
                ["😌 No more पानी खत्म होने की tension", "Customer को proactively remind मिलता है"],
                ["📈 Revenue +30% संभव", "Auto-reorder से regular orders बढ़ेंगे"],
                ["💚 Customer Loyalty बढ़ेगी", "जो ऐप care करे, वहाँ customer रहता है"],
                ["🚀 Word-of-mouth viral", "Unique feature = organic marketing"],
              ].map(([h, d]) => (
                <div key={h} style={{ display: "flex", gap: 12, marginBottom: 10 }}>
                  <span style={{ fontSize: 20 }}>{h.split(" ")[0]}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: DARK }}>{h.slice(h.indexOf(" ") + 1)}</div>
                    <div style={{ fontSize: 12, color: GRAY }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            {section.features.map((f, i) => (
              <FeatureCard key={i} feature={f} accent={section.color} />
            ))}
          </div>
        )}

        {/* Future Expansion */}
        {activeTab === "customer" && (
          <div style={{ marginTop: 20, background: "#fff", borderRadius: 14, padding: 18, border: `1.5px solid ${LIGHT}` }}>
            <div style={{ fontWeight: 700, color: DARK, marginBottom: 12 }}>🚀 Future Expansion</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {["RO Water Subscription", "Water Tanker Booking", "Water Purifier Service", "Water Quality Report", "Ice Cube Delivery", "Milk & Gas Delivery"].map(item => (
                <div key={item} style={{ background: BG, borderRadius: 10, padding: "10px 12px", fontSize: 12, color: GRAY, fontWeight: 500 }}>
                  🔮 {item}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom padding */}
      <div style={{ height: 32 }} />
    </div>
  );
}
