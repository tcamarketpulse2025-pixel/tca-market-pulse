import React, {useEffect, useState} from "react";

const defaultSite = {
  siteName: "📈 TCA Market Pulse",
  tagline: "Daily Technical Chart Analysis & Market Updates",
  baseUrl: "https://www.technicalchartanalysis.com",
  author: "Your Name",
  logoUrl: null
};

const DUMMY_POSTS = [
  {
    id: "p1",
    title: "Daily Market Update – 04 Sept 2025",
    kind: "End-of-Day",
    summary: "Nifty closed marginally higher as domestic cues offset weak global leads. Focus remains on 18,200 support.",
    keyPoints: [
      "Nifty previous close: 18,250",
      "Nifty high/low: 18,300 / 18,120",
      "Support: 18,200 (S1), 18,050 (S2)",
      "Resistance: 18,350 (R1), 18,500 (R2)",
      "Technical View: Bulls holding above VWAP, watch 18,200 for breakdown risk."
    ],
    indices: { nifty: "18,250", banknifty: "42,100", sensex: "61,400" },
    sources: [],
    createdAt: "2025-09-04T12:30:00.000Z",
    slug: "daily-market-update-04-sept-2025"
  },
  {
    id: "p2",
    title: "Weekly Nifty Outlook – Sept 2025",
    kind: "Weekly",
    summary: "Nifty consolidates in a broad range. A decisive weekly close above 18,500 may trigger the next leg higher.",
    keyPoints: [
      "Primary trend: Bullish above 17,800",
      "Key levels to watch: 18,500 (upside), 17,800 (downside)",
      "Strategy: Prefer long on dips with strict risk controls."
    ],
    indices: { nifty: "18,250" },
    sources: [],
    createdAt: "2025-09-01T08:00:00.000Z",
    slug: "weekly-nifty-outlook-sept-2025"
  },
  {
    id: "p3",
    title: "What is Technical Chart Analysis?",
    kind: "Educational",
    summary: "Technical chart analysis uses price, volume and indicators to identify potential trading opportunities and manage risk.",
    keyPoints: [
      "Focus on price action and market structure",
      "Common tools: EMA, VWAP, RSI, Supertrend",
      "Risk management: position sizing, stop-loss discipline"
    ],
    indices: {},
    sources: [],
    createdAt: "2025-08-28T09:00:00.000Z",
    slug: "what-is-technical-chart-analysis"
  }
];

function fmtISTDateTime(d) {
  return new Date(d).toLocaleString('en-IN', {timeZone: 'Asia/Kolkata', year:'numeric', month:'short', day:'2-digit', hour:'2-digit', minute:'2-digit'});
}

export default function App(){
  const [settings, setSettings] = useState(defaultSite);
  const [posts, setPosts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [viewPost, setViewPost] = useState(null);

  useEffect(()=> {
    // Seed posts on first load
    const raw = localStorage.getItem('mpd_posts_v1');
    if(raw){
      setPosts(JSON.parse(raw));
    } else {
      localStorage.setItem('mpd_posts_v1', JSON.stringify(DUMMY_POSTS));
      setPosts(DUMMY_POSTS);
    }
    const s = localStorage.getItem('mpd_settings_v1');
    if(s) setSettings(JSON.parse(s));
    else localStorage.setItem('mpd_settings_v1', JSON.stringify(defaultSite));
  }, []);

  useEffect(()=> localStorage.setItem('mpd_posts_v1', JSON.stringify(posts)), [posts]);
  useEffect(()=> localStorage.setItem('mpd_settings_v1', JSON.stringify(settings)), [settings]);

  const newPostTemplate = () => ({
    id: crypto.randomUUID(),
    title: "",
    kind: "Pre-Market",
    summary: "",
    keyPoints: [
      "Nifty previous close: xxxx",
      "Nifty high/low: xxxx – xxxx",
      "Support: S1 – xxxx | S2 – xxxx | S3 – xxxx",
      "Resistance: R1 – xxxx | R2 – xxxx | R3 – xxxx",
      "Technical View: short analyst note here"
    ],
    indices: { nifty:"", banknifty:"", sensex:""},
    sources: [],
    createdAt: new Date().toISOString(),
    slug: ""
  });

  const onCreate = () => setEditing(newPostTemplate());
  const onSave = (post) => {
    const obj = {...post, slug: post.slug || post.title.toLowerCase().replace(/[^a-z0-9\s-]/g,'').trim().replace(/\s+/g,'-')};
    setPosts(p => [obj, ...p]);
    setEditing(null);
    setViewPost(obj);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="logo">📈 TCA</div>
          <div>
            <h1>{settings.siteName}</h1>
            <p className="tagline">{settings.tagline}</p>
          </div>
        </div>
        <div className="actions">
          <button onClick={onCreate} className="btn primary">New Update</button>
          <button onClick={()=>{ const a = document.createElement('a'); a.href='#'; a.download='posts.json'; a.click();}} className="btn">Export JSON</button>
        </div>
      </header>

      <main className="container">
        <aside className="left">
          <h3>Recent Updates</h3>
          <ul className="post-list">
            {posts.map(p=>(
              <li key={p.id} onClick={()=>setViewPost(p)} className="post-item">
                <div className="small-meta">{p.kind} • {fmtISTDateTime(p.createdAt)} IST</div>
                <div className="post-title">{p.title}</div>
              </li>
            ))}
          </ul>
        </aside>

        <section className="content">
          {!viewPost && <div className="empty">Open a post or create <b>New Update</b>.</div>}
          {viewPost && (
            <article className="post">
              <h2>{viewPost.title}</h2>
              <div className="meta">{viewPost.kind} • {fmtISTDateTime(viewPost.createdAt)} IST</div>
              <p className="summary">{viewPost.summary}</p>
              {viewPost.keyPoints && <ul>{viewPost.keyPoints.map((k,i)=>(<li key={i}>{k}</li>))}</ul>}
            </article>
          )}
          {editing && (
            <EditPanel post={editing} onCancel={()=>setEditing(null)} onSave={onSave} />
          )}
        </section>
      </main>

      <footer className="footer">
        <div>© {new Date().getFullYear()} {settings.siteName}. Powered by technicalchartanalysis.com</div>
      </footer>
    </div>
  );
}

function EditPanel({post, onCancel, onSave}){
  const [p, setP] = useState(post);
  useEffect(()=> setP(post), [post]);
  return (
    <div className="edit-panel">
      <h3>New / Edit Update</h3>
      <label>Type
        <select value={p.kind} onChange={(e)=>setP({...p, kind:e.target.value})}>
          <option>Pre-Market</option><option>End-of-Day</option><option>Weekly</option><option>Educational</option>
        </select>
      </label>
      <label>Title
        <input value={p.title} onChange={(e)=>setP({...p, title:e.target.value})} />
      </label>
      <label>Summary
        <textarea value={p.summary} onChange={(e)=>setP({...p, summary:e.target.value})} />
      </label>
      <label>Key Points (one per line)
        <textarea value={p.keyPoints.join("\\n")} onChange={(e)=>setP({...p, keyPoints: e.target.value.split("\\n").filter(Boolean)})} />
      </label>
      <div className="edit-actions">
        <button onClick={onCancel} className="btn">Cancel</button>
        <button onClick={()=>onSave(p)} className="btn primary">Save</button>
      </div>
    </div>
  );
}
