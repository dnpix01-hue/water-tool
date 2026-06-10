import { useState, useEffect } from 'react';

const COLORS = {
  BLUE: '#0EA5E9',
  DEEP: '#0369A1',
  LIGHT: '#E0F2FE',
  WATER2: '#38BDF8',
  BG: '#F0F9FF',
  DARK: '#0C1A2E',
  GRAY: '#64748B',
  SUCCESS: '#10B981',
  WARN: '#F59E0B',
  DANGER: '#EF4444',
};

const tabs = [
  { id: 'customer', label: '👤 Customer' },
  { id: 'supplier', label: '🏭 Supplier' },
  { id: 'business', label: '💼 Business' },
  { id: 'ai', label: '🤖 AI Features' },
  { id: 'unique', label: '⭐ Unique' },
];

function App() {
  const [activeTab, setActiveTab] = useState('unique');
  const section = featureSections[activeTab];

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-wave">
          <svg viewBox="0 0 800 100" aria-hidden="true">
            <path
              d="M0,50 Q50,20 100,50 Q150,80 200,50 Q250,20 300,50 Q350,80 400,50 Q450,20 500,50 Q550,80 600,50 Q650,20 700,50 Q750,80 800,50 L800,100 L0,100 Z"
              fill="white"
            />
          </svg>
        </div>
        <div className="hero-copy">
          <div className="hero-icon">💧</div>
          <h1>JalSeva Pro</h1>
          <p>Complete Water Delivery Platform — Feature Roadmap</p>
        </div>
      </header>

      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={tab.id === activeTab ? 'tab-button active' : 'tab-button'}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <main className="content">
        <h2>{section.title}</h2>

        {activeTab === 'unique' ? (
          <UniqueSection />
        ) : (
          section.features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} accent={section.color} />
          ))
        )}

        {activeTab === 'customer' && <FutureExpansion />}
      </main>
    </div>
  );
}

function UniqueSection() {
  return (
    <>
      <section className="intro-card">
        <div className="pill">🌟 Market-Differentiating Feature</div>
        <p>
          यह feature किसी भी water delivery app में नहीं है। Customer अपना daily usage set करता है, ऐप AI से predict
          करता है — और सही वक्त पर remind करता है।
        </p>
      </section>
      <WaterLevelDemo />
      <section className="benefits-card">
        <h3>यह feature क्यों काम करेगा?</h3>
        <div className="benefits-grid">
          {[
            ['😌', 'No more पानी खत्म होने की tension', 'Customer को proactively remind मिलता है'],
            ['📈', 'Revenue +30% संभव', 'Auto-reorder से regular orders बढ़ेंगे'],
            ['💚', 'Customer Loyalty बढ़ेगी', 'जो ऐप care करे, वहाँ customer रहता है'],
            ['🚀', 'Word-of-mouth viral', 'Unique feature = organic marketing'],
          ].map(([emoji, title, description]) => (
            <div key={title} className="benefit-item">
              <div className="benefit-emoji">{emoji}</div>
              <div>
                <div className="benefit-title">{title}</div>
                <p className="benefit-desc">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function FutureExpansion() {
  return (
    <section className="future-card">
      <h3>🚀 Future Expansion</h3>
      <div className="future-grid">
        {[
          'RO Water Subscription',
          'Water Tanker Booking',
          'Water Purifier Service',
          'Water Quality Report',
          'Ice Cube Delivery',
          'Milk & Gas Delivery',
        ].map((item) => (
          <div key={item} className="future-pill">🔮 {item}</div>
        ))}
      </div>
    </section>
  );
}

function FeatureCard({ feature, accent }) {
  const [open, setOpen] = useState(false);

  return (
    <article className={open ? 'feature-card open' : 'feature-card'} onClick={() => setOpen((value) => !value)}>
      <div className="feature-header">
        <span className="feature-icon">{feature.icon}</span>
        <div className="feature-copy">
          <h4>{feature.name}</h4>
          <p>{feature.desc}</p>
        </div>
        <div className="feature-meta">
          <span className="status-badge" style={{ borderColor: accent, color: accent, backgroundColor: `${accent}22` }}>
            {feature.status}
          </span>
          <span>{open ? '▲' : '▼'}</span>
        </div>
      </div>

      {open && feature.demo && <div className="feature-demo">{feature.demo}</div>}
    </article>
  );
}

function Stat({ label, val, color }) {
  return (
    <div className="stat-item">
      <div>{label}</div>
      <div style={{ color: color || COLORS.DARK }}>{val}</div>
    </div>
  );
}

function WaterLevelDemo() {
  const [dailyUsage, setDailyUsage] = useState(20);
  const [currentLevel, setCurrentLevel] = useState(60);
  const [ordered, setOrdered] = useState(false);

  const daysLeft = Math.floor(currentLevel / dailyUsage);
  const pct = Math.min(100, (currentLevel / 200) * 100);
  const urgency = daysLeft <= 1 ? COLORS.DANGER : daysLeft <= 3 ? COLORS.WARN : COLORS.SUCCESS;
  const urgencyLabel = daysLeft <= 1 ? '🚨 Critical!' : daysLeft <= 3 ? '⚠️ Low Stock' : '✅ Sufficient';

  return (
    <section className="demo-card">
      <div className="demo-header">
        <div>
          <h3>Water Level Predictor</h3>
          <p>AI-powered consumption tracking</p>
        </div>
        <span className="status-pill" style={{ borderColor: urgency, color: urgency, backgroundColor: `${urgency}20` }}>
          {urgencyLabel}
        </span>
      </div>

      <div className="water-grid">
        <div className="tank-shell">
          <div className="tank-fill" style={{ height: `${pct}%`, background: `linear-gradient(180deg, ${COLORS.WATER2} 0%, ${COLORS.BLUE} 100%)` }}>
            <div className="tank-glow" />
          </div>
          <div className="tank-label" style={{ color: pct > 50 ? '#fff' : COLORS.DEEP }}>{currentLevel}L</div>
        </div>
        <div className="stats-list">
          <Stat label="Remaining" val={`${currentLevel}L`} />
          <Stat label="Daily Use" val={`${dailyUsage}L/day`} />
          <Stat label="Days Left" val={`${daysLeft} days`} color={urgency} />
        </div>
      </div>

      <div className="range-row">
        <label>
          Daily Usage: <strong>{dailyUsage}L</strong>
        </label>
        <input type="range" min={5} max={50} value={dailyUsage} onChange={(e) => setDailyUsage(Number(e.target.value))} />
      </div>
      <div className="range-row">
        <label>
          Current Stock: <strong>{currentLevel}L</strong>
        </label>
        <input type="range" min={0} max={200} step={5} value={currentLevel} onChange={(e) => setCurrentLevel(Number(e.target.value))} />
      </div>

      {daysLeft <= 3 && !ordered && (
        <div className="alert-card" style={{ borderColor: `${urgency}40`, backgroundColor: `${urgency}12` }}>
          <p className="alert-title">
            {daysLeft <= 1 ? '🚨 पानी आज खत्म हो सकता है!' : `⚠️ पानी ${daysLeft} दिन में खत्म होगा`}
          </p>
          <p className="alert-copy">क्या आप अभी 20L के 5 जार ऑर्डर करना चाहते हैं?</p>
          <button type="button" className="primary-button" style={{ background: urgency }} onClick={() => setOrdered(true)}>
            🛒 अभी ऑर्डर करें — ₹150
          </button>
        </div>
      )}

      {ordered && (
        <div className="success-card">
          <div className="success-icon">✅</div>
          <div className="success-text">ऑर्डर हो गया! कल सुबह 8 बजे डिलीवरी</div>
          <button type="button" className="text-button" onClick={() => setOrdered(false)}>
            Reset demo
          </button>
        </div>
      )}

      {daysLeft > 3 && (
        <div className="success-box">✅ पर्याप्त पानी है — अनुमानित {daysLeft} दिन चलेगा</div>
      )}
    </section>
  );
}

function LiveTrackingDemo() {
  const [step, setStep] = useState(0);
  const steps = [
    { icon: '✅', label: 'ऑर्डर कन्फर्म', time: '8:00 AM' },
    { icon: '🏭', label: 'वेयरहाउस से निकला', time: '8:45 AM' },
    { icon: '🚴', label: 'आपके पास आ रहा है', time: '9:10 AM' },
    { icon: '📍', label: '500m दूर है', time: '9:22 AM' },
    { icon: '🏠', label: 'डिलीवर हो गया', time: '9:25 AM' },
  ];

  useEffect(() => {
    const timer = setInterval(() => setStep((current) => (current + 1) % steps.length), 1800);
    return () => clearInterval(timer);
  }, [steps.length]);

  return (
    <section className="compact-card">
      <div className="compact-header">
        <h3>Live Delivery Tracking</h3>
        <p>Real-time order status</p>
      </div>
      {steps.map((item, index) => (
        <div key={item.label} className={index > step + 1 ? 'track-row faded' : 'track-row'}>
          <div className={index <= step ? 'track-badge active' : 'track-badge'}>{item.icon}</div>
          <div className="track-copy">
            <strong>{item.label}</strong>
            <span>{item.time}</span>
          </div>
          <div>{index <= step ? '✓' : index === step + 1 ? <span className="track-dot" /> : null}</div>
        </div>
      ))}
    </section>
  );
}

function RouteDemo() {
  const stops = [
    { name: 'Warehouse', x: 10, y: 70, done: true },
    { name: 'A-12 Shastri Nagar', x: 30, y: 30, done: true },
    { name: 'B-7 Gandhi Road', x: 55, y: 20, done: false },
    { name: 'C-3 Nehru Colony', x: 75, y: 45, done: false },
    { name: 'D-1 Vikas Marg', x: 88, y: 75, done: false },
  ];

  return (
    <section className="compact-card">
      <div className="compact-header">
        <h3>Smart Route Optimization</h3>
        <p>AI-optimized shortest delivery path</p>
      </div>
      <svg viewBox="0 0 100 100" className="route-map" aria-hidden="true">
        {stops.slice(0, -1).map((stop, index) => (
          <line
            key={stop.name}
            x1={stop.x}
            y1={stop.y}
            x2={stops[index + 1].x}
            y2={stops[index + 1].y}
            stroke={index < 1 ? COLORS.SUCCESS : COLORS.BLUE}
            strokeWidth="1.5"
            strokeDasharray={index < 1 ? '0' : '3,2'}
          />
        ))}
        {stops.map((stop) => (
          <g key={stop.name}>
            <circle cx={stop.x} cy={stop.y} r={stop.name === 'Warehouse' ? 5 : 4} fill={stop.done ? COLORS.SUCCESS : COLORS.BLUE} />
            <text x={stop.x} y={stop.y - 7} textAnchor="middle" fontSize="4" fill={COLORS.DARK}>
              {stop.name === 'Warehouse' ? '🏭' : '•'}
            </text>
          </g>
        ))}
      </svg>
      <div className="route-stats">
        {[
          ['12.4 km', 'Optimized Route'],
          ['34 min', 'Saved 18 min'],
          ['4 stops', 'Today'],
        ].map(([value, label]) => (
          <div key={label} className="route-stat">
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function AnalyticsDemo() {
  const data = [
    { day: 'Mon', val: 42 },
    { day: 'Tue', val: 58 },
    { day: 'Wed', val: 51 },
    { day: 'Thu', val: 73 },
    { day: 'Fri', val: 68 },
    { day: 'Sat', val: 90 },
    { day: 'Sun', val: 45 },
  ];
  const maxValue = Math.max(...data.map((item) => item.val), 1);

  return (
    <section className="compact-card">
      <div className="compact-header">
        <h3>Weekly Analytics</h3>
        <p>Deliveries this week</p>
      </div>
      <div className="chart-grid">
        {data.map((item) => (
          <div key={item.day} className="chart-bar">
            <div className="bar-fill" style={{ height: `${(item.val / maxValue) * 70}px` }} />
            <span>{item.day}</span>
          </div>
        ))}
      </div>
      <div className="analytics-summary">
        {[
          ['₹18,450', 'Revenue'],
          ['427', 'Orders'],
          ['98%', 'On-Time'],
        ].map(([value, label]) => (
          <div key={label} className="analytics-item">
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function WalletDemo() {
  const [balance, setBalance] = useState(250);
  const transactions = [
    { label: 'Order #1042 - 5 Jars', amt: -75, date: 'Today 9:00 AM' },
    { label: 'Referral Bonus - Ravi', amt: 50, date: 'Yesterday' },
    { label: 'Recharge', amt: 200, date: 'Jun 5' },
    { label: 'Order #1039 - 3 Jars', amt: -45, date: 'Jun 4' },
  ];

  return (
    <section className="compact-card">
      <div className="compact-header">
        <h3>Wallet System</h3>
        <p>Prepaid wallet, cashback, instant recharge, transaction history</p>
      </div>
      <div className="wallet-top">
        <div>
          <span>Available Balance</span>
          <strong>₹{balance}</strong>
        </div>
        <div className="wallet-actions">
          <button type="button" onClick={() => setBalance((value) => value + 100)}>
            + Add Money
          </button>
          <button type="button">🎁 Rewards</button>
        </div>
      </div>
      <div className="transaction-list">
        {transactions.map((txn) => (
          <div key={txn.label} className="transaction-row">
            <div>
              <strong>{txn.label}</strong>
              <span>{txn.date}</span>
            </div>
            <div className={txn.amt > 0 ? 'transaction-positive' : 'transaction-negative'}>
              {txn.amt > 0 ? '+' : '-'}₹{Math.abs(txn.amt)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ChurnDemo() {
  const customers = [
    { name: 'Ramesh Kumar', risk: 87, last: '12 days ago' },
    { name: 'Priya Sharma', risk: 62, last: '7 days ago' },
    { name: 'Arun Singh', risk: 23, last: '2 days ago' },
  ];

  return (
    <section className="compact-card">
      <div className="compact-header">
        <h3>Customer Churn Prediction</h3>
        <p>AI identifies at-risk customers</p>
      </div>
      <div className="churn-list">
        {customers.map((customer) => {
          const color = customer.risk > 70 ? COLORS.DANGER : customer.risk > 40 ? COLORS.WARN : COLORS.SUCCESS;
          return (
            <div key={customer.name} className="churn-row">
              <div className="avatar">{customer.name[0]}</div>
              <div>
                <strong>{customer.name}</strong>
                <span>Last order: {customer.last}</span>
              </div>
              <div style={{ color }}>
                <strong>{customer.risk}%</strong>
                <span>churn risk</span>
              </div>
            </div>
          );
        })}
      </div>
      <button type="button" className="primary-button full-width">
        📱 Send Retention Offers
      </button>
    </section>
  );
}

const featureSections = {
  customer: {
    title: 'Customer Features',
    color: COLORS.BLUE,
    features: [
      { icon: '📍', name: 'Live Delivery Tracking', desc: 'Real-time map view, delivery boy location, ETA updates', status: 'High Priority', demo: <LiveTrackingDemo /> },
      { icon: '⏰', name: 'Scheduled Delivery', desc: 'सुबह 7-9 या शाम 5-7 बजे का टाइम स्लॉट चुनें', status: 'High Priority' },
      { icon: '🔄', name: 'Auto-Reorder', desc: 'पानी खत्म होने से पहले automatically order हो जाए', status: 'Medium' },
      { icon: '👨‍👩‍👧', name: 'Family Members', desc: 'एक account में 5 तक family members जोड़ें, अलग-अलग addresses', status: 'Medium' },
      { icon: '🎁', name: 'Referral Program', desc: 'दोस्त जोड़ो → ₹50 wallet credit पाओ + दोस्त को 10% discount', status: 'Medium' },
      { icon: '⭐', name: 'Delivery Boy Rating', desc: '5-star rating + tip option, feedback to management', status: 'Low' },
    ],
  },
  supplier: {
    title: 'Supplier Features',
    color: '#7C3AED',
    features: [
      { icon: '🗺️', name: 'Smart Route Optimization', desc: 'AI से सबसे छोटा रूट, fuel बचाओ, समय बचाओ', status: 'High Priority', demo: <RouteDemo /> },
      { icon: '📦', name: 'Empty Bottle Tracking', desc: 'कितनी बोतलें गई, कितनी वापस आईं — real-time count', status: 'High Priority' },
      { icon: '👨‍💼', name: 'Delivery Boy Management', desc: 'Attendance, performance, earnings, route assignment', status: 'Medium' },
      { icon: '⛽', name: 'Fuel Expense Tracking', desc: 'Daily fuel log, km tracking, expense reports', status: 'Medium' },
      { icon: '📊', name: 'Analytics Dashboard', desc: 'Daily/Weekly/Monthly sales, revenue, trends', status: 'High Priority', demo: <AnalyticsDemo /> },
      { icon: '📈', name: 'Demand Forecasting', desc: 'AI predicts कितना stock चाहिए अगले हफ्ते', status: 'Low' },
    ],
  },
  business: {
    title: 'Business Features',
    color: '#059669',
    features: [
      { icon: '💰', name: 'Wallet System', desc: 'Prepaid wallet, cashback, instant recharge, transaction history', status: 'High Priority', demo: <WalletDemo /> },
      { icon: '🎟️', name: 'Coupons & Discounts', desc: 'First order free, bulk discount, festival offers, loyalty points', status: 'Medium' },
      { icon: '🏢', name: 'Corporate Orders', desc: 'Office bulk orders, monthly invoicing, GST billing, dedicated support', status: 'High Priority' },
      { icon: '🏠', name: 'Society Management', desc: 'एक Society के सभी orders एक जगह manage करो', status: 'Medium' },
      { icon: '📑', name: 'GST Invoice', desc: 'Auto-generated GST invoice, PDF download, email, Tally export', status: 'High Priority' },
    ],
  },
  ai: {
    title: 'AI Features',
    color: COLORS.DANGER,
    features: [
      { icon: '🤖', name: 'AI Water Requirement Prediction', desc: 'Family size + season + past usage से predict करो', status: 'Future' },
      { icon: '🤖', name: 'Customer Churn Prediction', desc: 'जो customer छोड़ने वाला हो उसे पहले से offer भेजो', status: 'Future', demo: <ChurnDemo /> },
      { icon: '🤖', name: 'Smart Delivery Suggestions', desc: 'Traffic + weather + priority से automatic schedule बनाओ', status: 'Future' },
    ],
  },
  unique: {
    title: '⭐ Unique Feature — Water Level Predictor',
    color: COLORS.BLUE,
    features: [],
  },
};

export default App;
