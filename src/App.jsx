import { useState, useEffect } from "react";

const DEMO_CLIENTS = [
  { id: 1, name: "Sarah M.", email: "sarah@email.com", goal: "Weight Loss", level: "Beginner", joined: "Apr 28", progress: 72 },
  { id: 2, name: "Jake T.", email: "jake@email.com", goal: "Muscle Gain", level: "Intermediate", joined: "May 1", progress: 45 },
  { id: 3, name: "Priya K.", email: "priya@email.com", goal: "Endurance", level: "Advanced", joined: "May 3", progress: 88 },
];

const DEMO_CONTENT = [
  { id: 1, title: "Week 1 Kickoff Workout", type: "Video", target: "All", date: "May 1", locked: false, description: "Full body activation to start your journey." },
  { id: 2, title: "Nutrition Guide PDF", type: "Document", target: "Weight Loss", date: "May 2", locked: false, description: "Macro targets and meal planning for fat loss." },
  { id: 3, title: "Advanced HIIT Circuit", type: "Video", target: "Advanced", date: "May 4", locked: true, description: "High intensity interval training for peak performance." },
  { id: 4, title: "Rest & Recovery Tips", type: "Article", target: "All", date: "May 5", locked: false, description: "Sleep, mobility, and stress management essentials." },
];

const typeColors = { Video: "#a3e635", Document: "#38bdf8", Article: "#f472b6" };

export default function App() {
  const [view, setView] = useState("landing"); // landing | signup | client | trainer | login
  const [clientData, setClientData] = useState(null);
  const [trainerLoggedIn, setTrainerLoggedIn] = useState(false);
  const [signupStep, setSignupStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", goal: "", level: "", injuries: "" });
  const [aiWelcome, setAiWelcome] = useState("");
  const [loadingAi, setLoadingAi] = useState(false);
  const [activeTab, setActiveTab] = useState("content");
  const [newPost, setNewPost] = useState({ title: "", type: "Video", target: "All", description: "" });
  const [posts, setPosts] = useState(DEMO_CONTENT);
  const [posting, setPosting] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState("");

  const generateWelcome = async (clientInfo) => {
    setLoadingAi(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: `You are a friendly, motivating fitness coach. Write a short, personalized welcome message (3-4 sentences) for a new client named ${clientInfo.name} whose goal is ${clientInfo.goal} and is at a ${clientInfo.level} level. ${clientInfo.injuries ? `They mentioned: ${clientInfo.injuries}.` : ""} Be warm, specific, and energizing. No emojis.` }]
        })
      });
      const data = await res.json();
      setAiWelcome(data.content[0].text);
    } catch {
      setAiWelcome("Welcome aboard! Your personalized plan is ready and waiting. Let's get to work.");
    }
    setLoadingAi(false);
  };

  const generateContentSuggestion = async () => {
    setPosting(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: `You are a fitness coach assistant. Suggest a short content post description (2 sentences max) for a fitness coaching platform. Post title: "${newPost.title}", Type: ${newPost.type}, Target audience: ${newPost.target}. Be direct and motivating. No emojis.` }]
        })
      });
      const data = await res.json();
      setAiSuggestion(data.content[0].text);
      setNewPost(p => ({ ...p, description: data.content[0].text }));
    } catch {
      setAiSuggestion("Great content for your clients.");
    }
    setPosting(false);
  };

  const handleSignup = async () => {
    await generateWelcome(form);
    setClientData({ ...form, progress: 0, content: posts.filter(p => p.target === "All" || p.target === form.goal || p.target === form.level) });
    setView("client");
  };

  const handleAddPost = () => {
    if (!newPost.title) return;
    setPosts(prev => [...prev, { ...newPost, id: Date.now(), date: "Today", locked: false }]);
    setNewPost({ title: "", type: "Video", target: "All", description: "" });
    setAiSuggestion("");
  };

  // --- STYLES ---
  const s = {
    page: { minHeight: "100vh", background: "#0a0a0a", color: "#f1f5f9", fontFamily: "system-ui, sans-serif" },
    nav: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 40px", borderBottom: "1px solid #1e293b" },
    logo: { fontWeight: 800, fontSize: 22, color: "#a3e635", letterSpacing: "-0.5px" },
    btn: { background: "#a3e635", color: "#0a0a0a", border: "none", borderRadius: 8, padding: "10px 22px", fontWeight: 700, cursor: "pointer", fontSize: 15 },
    btnOutline: { background: "transparent", color: "#a3e635", border: "1.5px solid #a3e635", borderRadius: 8, padding: "9px 20px", fontWeight: 700, cursor: "pointer", fontSize: 15 },
    btnGhost: { background: "transparent", color: "#94a3b8", border: "none", cursor: "pointer", fontSize: 14, padding: "8px 12px" },
    hero: { maxWidth: 720, margin: "80px auto 0", textAlign: "center", padding: "0 24px" },
    h1: { fontSize: 52, fontWeight: 900, lineHeight: 1.08, marginBottom: 18, letterSpacing: "-1px" },
    highlight: { color: "#a3e635" },
    sub: { fontSize: 18, color: "#94a3b8", lineHeight: 1.6, marginBottom: 36 },
    cardRow: { display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", padding: "60px 24px" },
    card: { background: "#111827", border: "1px solid #1e293b", borderRadius: 16, padding: "28px 24px", width: 220, textAlign: "center" },
    cardIcon: { fontSize: 32, marginBottom: 10 },
    cardTitle: { fontWeight: 700, fontSize: 15, marginBottom: 6 },
    cardSub: { color: "#64748b", fontSize: 13 },
    form: { maxWidth: 460, margin: "60px auto", background: "#111827", border: "1px solid #1e293b", borderRadius: 20, padding: "36px 32px" },
    label: { display: "block", fontSize: 13, color: "#94a3b8", marginBottom: 6, fontWeight: 600 },
    input: { width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: "11px 14px", color: "#f1f5f9", fontSize: 15, marginBottom: 18, outline: "none" },
    select: { width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, padding: "11px 14px", color: "#f1f5f9", fontSize: 15, marginBottom: 18, outline: "none" },
    dashboard: { maxWidth: 900, margin: "0 auto", padding: "40px 24px" },
    tab: (active) => ({ background: active ? "#a3e635" : "transparent", color: active ? "#0a0a0a" : "#94a3b8", border: active ? "none" : "1px solid #1e293b", borderRadius: 8, padding: "8px 18px", fontWeight: 700, cursor: "pointer", fontSize: 14 }),
    postCard: { background: "#111827", border: "1px solid #1e293b", borderRadius: 14, padding: "20px", marginBottom: 14 },
    badge: (color) => ({ display: "inline-block", background: color + "22", color: color, borderRadius: 6, padding: "2px 10px", fontSize: 12, fontWeight: 700, marginRight: 8 }),
    progress: { height: 7, background: "#1e293b", borderRadius: 99, overflow: "hidden", marginTop: 8 },
    progressBar: (pct) => ({ width: `${pct}%`, height: "100%", background: "#a3e635", borderRadius: 99 }),
    aiBox: { background: "#0f2a1a", border: "1px solid #16a34a", borderRadius: 12, padding: "18px 20px", marginBottom: 24, color: "#86efac", fontSize: 15, lineHeight: 1.6 },
    trainerCard: { background: "#111827", border: "1px solid #1e293b", borderRadius: 12, padding: "18px 20px", marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "space-between" },
  };

  // --- LANDING PAGE ---
  if (view === "landing") return (
    <div style={s.page}>
      <nav style={s.nav}>
        <span style={s.logo}>CoachOS</span>
        <div style={{ display: "flex", gap: 12 }}>
          <button style={s.btnGhost} onClick={() => setView("login")}>Trainer Login</button>
          <button style={s.btn} onClick={() => setView("signup")}>Get Started</button>
        </div>
      </nav>
      <div style={s.hero}>
        <h1 style={s.h1}>Your coach.<br /><span style={s.highlight}>Always on.</span></h1>
        <p style={s.sub}>Sign up in minutes. Get a personalized program built around your goals, level, and lifestyle — updated by your coach every week.</p>
        <button style={{ ...s.btn, fontSize: 17, padding: "14px 36px", borderRadius: 12 }} onClick={() => setView("signup")}>Start for free</button>
      </div>
      <div style={s.cardRow}>
        {[
          { icon: "🎯", title: "Goal-Based Plans", sub: "Weight loss, muscle gain, endurance — built for you." },
          { icon: "🤖", title: "AI-Powered Welcome", sub: "Personalized intro the moment you join." },
          { icon: "📚", title: "Coach Content Hub", sub: "Videos, guides, and articles tailored to your level." },
          { icon: "📈", title: "Progress Tracking", sub: "See your momentum week over week." },
        ].map(f => (
          <div key={f.title} style={s.card}>
            <div style={s.cardIcon}>{f.icon}</div>
            <div style={s.cardTitle}>{f.title}</div>
            <div style={s.cardSub}>{f.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );

  // --- SIGNUP ---
  if (view === "signup") return (
    <div style={s.page}>
      <nav style={s.nav}>
        <span style={s.logo}>CoachOS</span>
        <button style={s.btnGhost} onClick={() => setView("landing")}>← Back</button>
      </nav>
      <div style={s.form}>
        <h2 style={{ fontWeight: 800, fontSize: 24, marginBottom: 8 }}>Create your account</h2>
        <p style={{ color: "#64748b", marginBottom: 28, fontSize: 14 }}>Step {signupStep} of 2</p>
        {signupStep === 1 ? (
          <>
            <label style={s.label}>Full Name</label>
            <input style={s.input} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Jane Smith" />
            <label style={s.label}>Email</label>
            <input style={s.input} value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="jane@email.com" />
            <button style={{ ...s.btn, width: "100%", padding: 13 }} onClick={() => setSignupStep(2)} disabled={!form.name || !form.email}>Continue →</button>
          </>
        ) : (
          <>
            <label style={s.label}>Primary Goal</label>
            <select style={s.select} value={form.goal} onChange={e => setForm(f => ({ ...f, goal: e.target.value }))}>
              <option value="">Select a goal</option>
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>Endurance</option>
              <option>General Fitness</option>
            </select>
            <label style={s.label}>Experience Level</label>
            <select style={s.select} value={form.level} onChange={e => setForm(f => ({ ...f, level: e.target.value }))}>
              <option value="">Select level</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
            <label style={s.label}>Any injuries or limitations? (optional)</label>
            <input style={s.input} value={form.injuries} onChange={e => setForm(f => ({ ...f, injuries: e.target.value }))} placeholder="e.g. bad knees, shoulder issue" />
            <button style={{ ...s.btn, width: "100%", padding: 13, opacity: (!form.goal || !form.level || loadingAi) ? 0.6 : 1 }} onClick={handleSignup} disabled={!form.goal || !form.level || loadingAi}>
              {loadingAi ? "Building your plan..." : "Join CoachOS →"}
            </button>
          </>
        )}
      </div>
    </div>
  );

  // --- CLIENT DASHBOARD ---
  if (view === "client" && clientData) return (
    <div style={s.page}>
      <nav style={s.nav}>
        <span style={s.logo}>CoachOS</span>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ color: "#64748b", fontSize: 14 }}>Hey, {clientData.name.split(" ")[0]} 👋</span>
          <button style={s.btnGhost} onClick={() => setView("landing")}>Sign out</button>
        </div>
      </nav>
      <div style={s.dashboard}>
        {aiWelcome && <div style={s.aiBox}><strong>Your coach says:</strong><br />{aiWelcome}</div>}
        <div style={{ display: "flex", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
          {[
            { label: "Goal", value: clientData.goal },
            { label: "Level", value: clientData.level },
            { label: "Progress", value: `${clientData.progress}%` },
          ].map(stat => (
            <div key={stat.label} style={{ ...s.card, flex: 1, minWidth: 140, textAlign: "left" }}>
              <div style={{ color: "#64748b", fontSize: 12, marginBottom: 4 }}>{stat.label}</div>
              <div style={{ fontWeight: 800, fontSize: 22, color: "#a3e635" }}>{stat.value}</div>
              {stat.label === "Progress" && <div style={s.progress}><div style={s.progressBar(clientData.progress)} /></div>}
            </div>
          ))}
        </div>
        <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Your Content</h3>
        {clientData.content.map(post => (
          <div key={post.id} style={s.postCard}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontWeight: 700, fontSize: 16 }}>{post.locked ? "🔒 " : ""}{post.title}</span>
              <span style={s.badge(typeColors[post.type])}>{post.type}</span>
            </div>
            <p style={{ color: "#94a3b8", fontSize: 14 }}>{post.locked ? "Unlock this content by reaching the next milestone." : post.description}</p>
            <div style={{ color: "#475569", fontSize: 12, marginTop: 8 }}>{post.date}</div>
          </div>
        ))}
      </div>
    </div>
  );

  // --- TRAINER LOGIN ---
  if (view === "login") return (
    <div style={s.page}>
      <nav style={s.nav}>
        <span style={s.logo}>CoachOS</span>
        <button style={s.btnGhost} onClick={() => setView("landing")}>← Back</button>
      </nav>
      <div style={s.form}>
        <h2 style={{ fontWeight: 800, fontSize: 24, marginBottom: 24 }}>Trainer Login</h2>
        <label style={s.label}>Email</label>
        <input style={s.input} placeholder="coach@email.com" />
        <label style={s.label}>Password</label>
        <input style={s.input} type="password" placeholder="••••••••" />
        <button style={{ ...s.btn, width: "100%", padding: 13 }} onClick={() => { setTrainerLoggedIn(true); setView("trainer"); }}>Log in</button>
      </div>
    </div>
  );

  // --- TRAINER DASHBOARD ---
  if (view === "trainer") return (
    <div style={s.page}>
      <nav style={s.nav}>
        <span style={s.logo}>CoachOS</span>
        <div style={{ display: "flex", gap: 12 }}>
          <button style={s.btnGhost} onClick={() => setView("landing")}>Sign out</button>
        </div>
      </nav>
      <div style={s.dashboard}>
        <h2 style={{ fontWeight: 800, fontSize: 26, marginBottom: 24 }}>Coach Dashboard</h2>
        <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
          {["content", "clients"].map(t => <button key={t} style={s.tab(activeTab === t)} onClick={() => setActiveTab(t)}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>)}
        </div>

        {activeTab === "clients" && (
          <>
            <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Active Clients ({DEMO_CLIENTS.length})</h3>
            {DEMO_CLIENTS.map(c => (
              <div key={c.id} style={s.trainerCard}>
                <div>
                  <div style={{ fontWeight: 700 }}>{c.name}</div>
                  <div style={{ color: "#64748b", fontSize: 13 }}>{c.email} · {c.goal} · {c.level}</div>
                  <div style={{ ...s.progress, width: 180 }}><div style={s.progressBar(c.progress)} /></div>
                </div>
                <div style={{ color: "#a3e635", fontWeight: 700 }}>{c.progress}%</div>
              </div>
            ))}
          </>
        )}

        {activeTab === "content" && (
          <>
            <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Post New Content</h3>
            <div style={{ ...s.form, margin: "0 0 28px", padding: "24px" }}>
              <label style={s.label}>Title</label>
              <input style={s.input} value={newPost.title} onChange={e => setNewPost(p => ({ ...p, title: e.target.value }))} placeholder="e.g. Week 2 Upper Body Blast" />
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <label style={s.label}>Type</label>
                  <select style={s.select} value={newPost.type} onChange={e => setNewPost(p => ({ ...p, type: e.target.value }))}>
                    <option>Video</option><option>Document</option><option>Article</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={s.label}>Target</label>
                  <select style={s.select} value={newPost.target} onChange={e => setNewPost(p => ({ ...p, target: e.target.value }))}>
                    <option>All</option><option>Weight Loss</option><option>Muscle Gain</option><option>Endurance</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                  </select>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                <button style={s.btnOutline} onClick={generateContentSuggestion} disabled={!newPost.title || posting}>{posting ? "Thinking..." : "✨ AI Suggest"}</button>
              </div>
              {aiSuggestion && <div style={{ ...s.aiBox, marginBottom: 14, fontSize: 13 }}>{aiSuggestion}</div>}
              <label style={s.label}>Description</label>
              <textarea style={{ ...s.input, minHeight: 72, resize: "vertical" }} value={newPost.description} onChange={e => setNewPost(p => ({ ...p, description: e.target.value }))} placeholder="Describe this content..." />
              <button style={{ ...s.btn, width: "100%" }} onClick={handleAddPost}>Publish Post</button>
            </div>
            <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Published Content ({posts.length})</h3>
            {posts.map(post => (
              <div key={post.id} style={s.postCard}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 700 }}>{post.title}</span>
                  <div><span style={s.badge(typeColors[post.type] || "#94a3b8")}>{post.type}</span><span style={{ color: "#475569", fontSize: 12 }}>{post.date}</span></div>
                </div>
                <p style={{ color: "#94a3b8", fontSize: 13, marginTop: 6 }}>{post.description}</p>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );

  return null;
}
