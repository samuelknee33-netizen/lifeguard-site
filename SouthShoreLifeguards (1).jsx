import { useState, useEffect } from "react";

const GUARDS = [
  {
    id: 1, name: "Sam", ini: "S", color: "#0369a1", bg: "#e0f2fe",
    cert: ["Red Cross Lifeguard", "CPR/AED Certified", "First Aid"],
    bio: "3+ years of pool safety experience. Calm and professional at large gatherings and pool parties of any size.",
    avail: [10, 11, 16, 17, 18, 23, 24, 25, 30, 31],
  },
  {
    id: 2, name: "Gio", ini: "Gi", color: "#b45309", bg: "#fef3c7",
    cert: ["Red Cross Lifeguard", "CPR/AED Certified", "Water Safety Instructor"],
    bio: "Competitive swimmer with expert water safety training. Fast in emergencies, composed under pressure.",
    avail: [9, 10, 15, 16, 17, 22, 23, 24, 29, 30, 31],
  },
  {
    id: 3, name: "Gael", ini: "Ga", color: "#047857", bg: "#d1fae5",
    cert: ["Red Cross Lifeguard", "CPR/AED Certified", "First Aid"],
    bio: "Event specialist with experience at birthdays, graduations, and family gatherings. Detail-oriented and friendly.",
    avail: [10, 11, 12, 17, 18, 19, 24, 25, 26, 31],
  },
];

const WD = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const CELLS = [...Array(5).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)];
const TODAY = 8;
const SF = "'Cormorant Garamond', Georgia, serif";
const NF = "'Nunito Sans', system-ui, sans-serif";

function Cal({ guard: g, sel, onPick, sm }) {
  return (
    <div style={{ userSelect: "none" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: sm ? 1 : 2, marginBottom: 4 }}>
        {WD.map(d => <div key={d} style={{ textAlign: "center", fontSize: sm ? 7 : 9, fontWeight: 700, color: "#94a3b8", fontFamily: NF }}>{d}</div>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: sm ? 1 : 2 }}>
        {CELLS.map((d, i) => {
          if (!d) return <div key={i} />;
          const past = d < TODAY, ok = g.avail.includes(d) && !past, act = sel === d;
          return (
            <div key={i} onClick={() => ok && onPick && onPick(d)} style={{
              aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center",
              borderRadius: sm ? 3 : 5, fontSize: sm ? 8 : 10, fontWeight: ok ? 700 : 400, fontFamily: NF,
              background: act ? g.color : ok ? g.color + "22" : "transparent",
              color: act ? "#fff" : past ? "#e2e8f0" : ok ? g.color : "#d1d5db",
              cursor: ok ? "pointer" : "default", transition: "background .1s",
              border: act ? `1px solid ${g.color}` : "1px solid transparent",
            }}>{d}</div>
          );
        })}
      </div>
    </div>
  );
}

const NAVY = "#0a1f3c";
const OCEAN = "#0284c7";
const SAND = "#f8f4ef";

export default function App() {
  const [pg, setPg] = useState("home");
  const [prof, setProf] = useState(null);
  const [step, setStep] = useState(1);
  const [cs, setCs] = useState({ 1: null, 2: null, 3: null });
  const [bk, setBk] = useState({ date: null, guards: [], hrs: 3, et: "", name: "", email: "", phone: "", msg: "" });

  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,500;0,600;0,700;1,400&family=Nunito+Sans:wght@300;400;600;700;800&display=swap";
    document.head.appendChild(l);
    return () => { try { document.head.removeChild(l); } catch (e) { } };
  }, []);

  const up = p => setBk(b => ({ ...b, ...p }));
  const tog = id => setBk(b => ({ ...b, guards: b.guards.includes(id) ? b.guards.filter(x => x !== id) : [...b.guards, id] }));
  const go = (gid = null, date = null) => {
    setBk({ date: date || null, guards: gid ? [gid] : [], hrs: 3, et: "", name: "", email: "", phone: "", msg: "" });
    setStep(date ? 2 : 1);
    setPg("book");
  };

  const avail = bk.date ? GUARDS.filter(g => g.avail.includes(bk.date)) : GUARDS;
  const bkN = bk.guards.map(id => GUARDS.find(g => g.id === id)?.name).filter(Boolean);

  const Btn = ({ col, outline, dis, onClick, children, style = {} }) => (
    <button onClick={!dis ? onClick : undefined} style={{
      fontFamily: NF, fontSize: 12, fontWeight: 700, cursor: dis ? "not-allowed" : "pointer",
      border: outline ? `1.5px solid ${col}` : "none", borderRadius: 8,
      background: dis ? "#e2e8f0" : outline ? "transparent" : col,
      color: dis ? "#94a3b8" : outline ? col : "#fff",
      letterSpacing: "0.02em", transition: "opacity .15s", padding: "10px 20px",
      ...style
    }}>{children}</button>
  );

  const inp = { width: "100%", padding: "11px 14px", borderRadius: 8, border: "1.5px solid #e2e8f0", fontSize: 13, fontFamily: NF, color: "#1a1a2e", outline: "none", boxSizing: "border-box", background: "#fff" };
  const card = { background: "#fff", borderRadius: 16, boxShadow: "0 1px 3px rgba(0,0,0,.06),0 4px 20px rgba(0,0,0,.07)" };

  // ── PROFILE ──────────────────────────────────────────────────────
  if (prof) {
    const g = prof;
    return (
      <div style={{ minHeight: "100vh", background: SAND, fontFamily: NF }}>
        <div style={{ background: NAVY, padding: "14px 20px", display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={() => setProf(null)} style={{ background: "transparent", border: "none", cursor: "pointer", color: "#7dd3fc", fontSize: 13, fontWeight: 700, fontFamily: NF, padding: "4px 0" }}>← Back</button>
          <span style={{ color: "rgba(255,255,255,.3)" }}>|</span>
          <span style={{ color: "#fff", fontFamily: SF, fontSize: 15, fontWeight: 600 }}>{g.name}'s Profile</span>
        </div>
        <div style={{ maxWidth: 480, margin: "28px auto", padding: "0 20px 40px" }}>
          <div style={{ ...card, marginBottom: 16, overflow: "hidden" }}>
            <div style={{ height: 4, background: g.color }} />
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 20 }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: g.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 600, color: g.color, fontFamily: SF, flexShrink: 0 }}>{g.ini}</div>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 600, fontFamily: SF, color: NAVY }}>{g.name}</div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>South Shore Lifeguards · Certified</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.7, margin: "0 0 20px" }}>{g.bio}</p>
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", letterSpacing: ".07em", textTransform: "uppercase", marginBottom: 10 }}>Certifications</div>
                {g.cert.map(c => (
                  <div key={c} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", background: g.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: g.color, fontWeight: 700, flexShrink: 0 }}>✓</div>
                    <span style={{ fontSize: 13, color: "#334155", fontWeight: 600 }}>{c}</span>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", letterSpacing: ".07em", textTransform: "uppercase", marginBottom: 10 }}>May 2026 Availability</div>
              <Cal guard={g} sel={bk.date} onPick={d => up({ date: d })} />
            </div>
          </div>
          <Btn col={g.color} onClick={() => { setProf(null); go(g.id, bk.date); }} style={{ width: "100%", padding: "14px", borderRadius: 10, fontSize: 14 }}>
            Book {g.name}
          </Btn>
        </div>
      </div>
    );
  }

  // ── BOOKING ──────────────────────────────────────────────────────
  if (pg === "book") {
    const STEPS = ["Date", "Guards", "Details", "Review"];
    const ok1 = !!bk.date, ok2 = bk.guards.length > 0, ok3 = bk.name && bk.email;
    return (
      <div style={{ minHeight: "100vh", background: SAND, fontFamily: NF }}>
        <div style={{ background: NAVY, padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => { setPg("home"); setStep(1); }} style={{ background: "transparent", border: "none", cursor: "pointer", color: "#7dd3fc", fontSize: 13, fontWeight: 700, fontFamily: NF, padding: "4px 0" }}>← Home</button>
          <span style={{ color: "#fff", fontFamily: SF, fontSize: 16, fontWeight: 600 }}>South Shore Lifeguards</span>
          <div style={{ width: 60 }} />
        </div>
        <div style={{ maxWidth: 500, margin: "28px auto", padding: "0 20px 48px" }}>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <h1 style={{ fontSize: 26, fontWeight: 600, fontFamily: SF, color: NAVY, margin: "0 0 6px" }}>Book Your Lifeguards</h1>
            <p style={{ fontSize: 12, color: "#64748b", margin: 0 }}>Free inquiry — we'll respond to confirm rates</p>
          </div>
          {/* Step indicators */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", marginBottom: 28 }}>
            {STEPS.map((name, i) => {
              const n = i + 1, done = n < step, act = n === step;
              return (
                <div key={name} style={{ display: "flex", alignItems: "center" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 56 }}>
                    <div style={{ width: 26, height: 26, borderRadius: "50%", background: done ? OCEAN : act ? NAVY : "#e2e8f0", color: done || act ? "#fff" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, fontFamily: NF }}>{done ? "✓" : n}</div>
                    <span style={{ fontSize: 9, fontWeight: act ? 700 : 400, color: act ? NAVY : done ? OCEAN : "#94a3b8", fontFamily: NF }}>{name}</span>
                  </div>
                  {i < STEPS.length - 1 && <div style={{ width: 20, height: 1, background: "#e2e8f0", margin: "0 2px", marginBottom: 16 }} />}
                </div>
              );
            })}
          </div>

          {/* Step 1 – Date */}
          {step === 1 && (
            <div>
              <div style={{ textAlign: "center", marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: NAVY, marginBottom: 4 }}>When is your event?</div>
                <div style={{ fontSize: 12, color: "#64748b" }}>Colored dots show which guards are available each day</div>
              </div>
              <div style={{ ...card, padding: 20, marginBottom: 16 }}>
                <div style={{ textAlign: "center", fontSize: 15, fontWeight: 600, fontFamily: SF, color: NAVY, marginBottom: 14 }}>May 2026</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, marginBottom: 6 }}>
                  {WD.map(d => <div key={d} style={{ textAlign: "center", fontSize: 10, fontWeight: 700, color: "#94a3b8", fontFamily: NF }}>{d}</div>)}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4 }}>
                  {CELLS.map((d, i) => {
                    if (!d) return <div key={i} />;
                    const past = d < TODAY;
                    const here = GUARDS.filter(g => g.avail.includes(d) && !past);
                    const ok = here.length > 0;
                    const act = bk.date === d;
                    return (
                      <div key={i} onClick={() => ok && up({ date: d })} style={{ aspectRatio: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, borderRadius: 7, cursor: ok ? "pointer" : "default", background: act ? NAVY : ok ? "#dbeafe" : "transparent", border: act ? "2px solid #0284c7" : ok ? "1px solid #bfdbfe" : "1px solid transparent", transition: "all .12s" }}>
                        <span style={{ fontSize: 11, fontWeight: ok ? 700 : 400, fontFamily: NF, color: act ? "#fff" : past ? "#e2e8f0" : ok ? NAVY : "#cbd5e1" }}>{d}</span>
                        {ok && !act && <div style={{ display: "flex", gap: 2 }}>{here.map(g => <div key={g.id} style={{ width: 4, height: 4, borderRadius: "50%", background: g.color }} />)}</div>}
                      </div>
                    );
                  })}
                </div>
                <div style={{ marginTop: 14, display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                  {GUARDS.map(g => (
                    <div key={g.id} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: g.color }} />
                      <span style={{ fontSize: 10, color: "#64748b", fontFamily: NF }}>{g.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              {bk.date && <div style={{ padding: "11px 16px", background: "#dbeafe", borderRadius: 8, textAlign: "center", fontSize: 13, fontWeight: 700, color: OCEAN, marginBottom: 16 }}>May {bk.date}, 2026 selected</div>}
              <Btn col={ok1 ? NAVY : "#e2e8f0"} dis={!ok1} onClick={() => setStep(2)} style={{ width: "100%", padding: "13px", borderRadius: 10, fontSize: 13, color: ok1 ? "#fff" : "#94a3b8" }}>Continue →</Btn>
            </div>
          )}

          {/* Step 2 – Guards */}
          {step === 2 && (
            <div>
              <div style={{ textAlign: "center", marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: NAVY, marginBottom: 4 }}>Who do you need?</div>
                <div style={{ fontSize: 12, color: "#64748b" }}>Guards available on May {bk.date} — tap to select</div>
              </div>
              {avail.map(g => {
                const sel = bk.guards.includes(g.id);
                return (
                  <div key={g.id} onClick={() => tog(g.id)} style={{ ...card, padding: 16, marginBottom: 10, cursor: "pointer", display: "flex", alignItems: "center", gap: 14, border: sel ? `2px solid ${g.color}` : "2px solid transparent", boxShadow: sel ? `0 0 0 3px ${g.color}18,0 2px 8px rgba(0,0,0,.06)` : "0 1px 3px rgba(0,0,0,.06)", transition: "all .15s" }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: g.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, fontWeight: 600, color: g.color, fontFamily: SF, flexShrink: 0 }}>{g.ini}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: NAVY, fontFamily: SF }}>{g.name}</div>
                      <div style={{ fontSize: 10, color: "#64748b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{g.cert.join(" · ")}</div>
                    </div>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, background: sel ? g.color : "#f1f5f9", border: `2px solid ${sel ? g.color : "#e2e8f0"}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "all .15s" }}>
                      {sel && <span style={{ color: "#fff", fontSize: 11, fontWeight: 700, lineHeight: 1 }}>✓</span>}
                    </div>
                  </div>
                );
              })}
              {GUARDS.filter(g => !avail.find(a => a.id === g.id)).map(g => (
                <div key={g.id} style={{ ...card, padding: 16, marginBottom: 10, display: "flex", alignItems: "center", gap: 14, opacity: .4 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, fontWeight: 600, color: "#94a3b8", fontFamily: SF, flexShrink: 0 }}>{g.ini}</div>
                  <div><div style={{ fontSize: 15, fontWeight: 700, color: "#94a3b8", fontFamily: SF }}>{g.name}</div><div style={{ fontSize: 10, color: "#94a3b8" }}>Not available May {bk.date}</div></div>
                </div>
              ))}
              {ok2 && (
                <div style={{ ...card, padding: 16, marginTop: 16 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#64748b", letterSpacing: ".07em", textTransform: "uppercase", marginBottom: 10 }}>Event Duration</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <button onClick={() => up({ hrs: Math.max(1, bk.hrs - 1) })} style={{ width: 34, height: 34, borderRadius: "50%", border: "1.5px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center", color: "#334155", fontFamily: NF }}>−</button>
                    <div style={{ flex: 1, textAlign: "center" }}>
                      <span style={{ fontSize: 22, fontWeight: 600, fontFamily: SF, color: NAVY }}>{bk.hrs}</span>
                      <span style={{ fontSize: 12, color: "#64748b", fontFamily: NF, marginLeft: 4 }}>hours</span>
                    </div>
                    <button onClick={() => up({ hrs: Math.min(12, bk.hrs + 1) })} style={{ width: 34, height: 34, borderRadius: "50%", border: "1.5px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center", color: "#334155", fontFamily: NF }}>+</button>
                  </div>
                </div>
              )}
              <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                <Btn col="#e2e8f0" outline onClick={() => setStep(1)} style={{ flex: 1, padding: "13px", borderRadius: 10, fontSize: 13, color: "#64748b" }}>← Back</Btn>
                <Btn col={ok2 ? NAVY : "#e2e8f0"} dis={!ok2} onClick={() => setStep(3)} style={{ flex: 2, padding: "13px", borderRadius: 10, fontSize: 13, color: ok2 ? "#fff" : "#94a3b8" }}>Continue →</Btn>
              </div>
            </div>
          )}

          {/* Step 3 – Details */}
          {step === 3 && (
            <div>
              <div style={{ textAlign: "center", marginBottom: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: NAVY, marginBottom: 4 }}>Your details</div>
                <div style={{ fontSize: 12, color: "#64748b" }}>We'll reach out to discuss rates and confirm</div>
              </div>
              <div style={{ background: NAVY, borderRadius: 10, padding: "11px 16px", marginBottom: 20, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <span style={{ color: "#7dd3fc", fontSize: 11, fontWeight: 700 }}>May {bk.date}</span>
                <span style={{ color: "#7dd3fc", fontSize: 11, fontWeight: 700 }}>·</span>
                <span style={{ color: "#7dd3fc", fontSize: 11, fontWeight: 700 }}>{bkN.join(" + ")}</span>
                <span style={{ color: "#7dd3fc", fontSize: 11, fontWeight: 700 }}>·</span>
                <span style={{ color: "#7dd3fc", fontSize: 11, fontWeight: 700 }}>{bk.hrs} hrs</span>
              </div>
              {[
                { k: "name", label: "Full Name *", ph: "Your name", type: "text" },
                { k: "email", label: "Email *", ph: "your@email.com", type: "email" },
                { k: "phone", label: "Phone", ph: "(555) 000-0000", type: "tel" },
                { k: "et", label: "Event Type", ph: "e.g. Birthday party, graduation…", type: "text" },
              ].map(f => (
                <div key={f.k} style={{ marginBottom: 12 }}>
                  <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: "#64748b", marginBottom: 5, letterSpacing: ".07em", textTransform: "uppercase" }}>{f.label}</label>
                  <input type={f.type} style={inp} value={bk[f.k]} onChange={e => up({ [f.k]: e.target.value })} placeholder={f.ph} />
                </div>
              ))}
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: "#64748b", marginBottom: 5, letterSpacing: ".07em", textTransform: "uppercase" }}>Message / Rate Discussion</label>
                <textarea style={{ ...inp, resize: "vertical" }} rows={4} value={bk.msg} onChange={e => up({ msg: e.target.value })} placeholder="Tell us about your event — pool size, number of guests, and any questions about rates…" />
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <Btn col="#e2e8f0" outline onClick={() => setStep(2)} style={{ flex: 1, padding: "13px", borderRadius: 10, fontSize: 13, color: "#64748b" }}>← Back</Btn>
                <Btn col={ok3 ? NAVY : "#e2e8f0"} dis={!ok3} onClick={() => setStep(4)} style={{ flex: 2, padding: "13px", borderRadius: 10, fontSize: 13, color: ok3 ? "#fff" : "#94a3b8" }}>Review →</Btn>
              </div>
            </div>
          )}

          {/* Step 4 – Review */}
          {step === 4 && (
            <div>
              <div style={{ textAlign: "center", marginBottom: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: NAVY }}>Review your inquiry</div>
              </div>
              <div style={{ ...card, padding: 20, marginBottom: 16 }}>
                {[["Event Date", `May ${bk.date}, 2026`], ["Lifeguard(s)", bkN.join(" & ")], ["Duration", `${bk.hrs} hours`], ["Event Type", bk.et || "—"], ["Name", bk.name], ["Email", bk.email], ["Phone", bk.phone || "—"]].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "9px 0", borderBottom: "1px solid #f1f5f9", gap: 12 }}>
                    <span style={{ fontSize: 12, color: "#64748b", fontWeight: 600, whiteSpace: "nowrap" }}>{k}</span>
                    <span style={{ fontSize: 12, color: NAVY, fontWeight: 700, textAlign: "right" }}>{v}</span>
                  </div>
                ))}
                {bk.msg && <div style={{ marginTop: 12 }}><div style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", letterSpacing: ".07em", textTransform: "uppercase", marginBottom: 6 }}>Message</div><div style={{ fontSize: 12, color: "#475569", lineHeight: 1.6 }}>{bk.msg}</div></div>}
              </div>
              <div style={{ background: "#fef9c3", borderRadius: 10, padding: "12px 14px", marginBottom: 20, fontSize: 12, color: "#713f12", lineHeight: 1.6 }}>
                This sends a direct inquiry to <strong>{bkN.join(" & ")}</strong> — they'll respond to discuss the rate and confirm your event.
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <Btn col="#e2e8f0" outline onClick={() => setStep(3)} style={{ flex: 1, padding: "13px", borderRadius: 10, fontSize: 13, color: "#64748b" }}>← Edit</Btn>
                <Btn col={OCEAN} onClick={() => setPg("confirm")} style={{ flex: 2, padding: "13px", borderRadius: 10, fontSize: 13 }}>Send Inquiry ✓</Btn>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── CONFIRMATION ─────────────────────────────────────────────────
  if (pg === "confirm") return (
    <div style={{ minHeight: "100vh", background: SAND, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: NF }}>
      <div style={{ ...card, padding: 32, maxWidth: 400, width: "100%", textAlign: "center" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#d1fae5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 16px" }}>✓</div>
        <div style={{ fontSize: 26, fontWeight: 600, fontFamily: SF, color: NAVY, marginBottom: 8 }}>Inquiry Sent!</div>
        <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7, margin: "0 0 20px" }}>
          Your inquiry was sent to <strong>{bkN.join(" & ")}</strong>. Expect a reply at <strong>{bk.email}</strong> to confirm your <strong>May {bk.date}</strong> event.
        </p>
        <div style={{ background: SAND, borderRadius: 10, padding: "12px 16px", marginBottom: 24, fontSize: 12, color: "#64748b", lineHeight: 1.6 }}>Typical response time: under 2 hours on available days</div>
        <Btn col={NAVY} onClick={() => { setPg("home"); setStep(1); setBk({ date: null, guards: [], hrs: 3, et: "", name: "", email: "", phone: "", msg: "" }); }} style={{ width: "100%", padding: "13px", borderRadius: 10, fontSize: 13 }}>← Back to Home</Btn>
      </div>
    </div>
  );

  // ── HOME ─────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: SAND, fontFamily: NF }}>

      {/* NAV */}
      <nav style={{ background: NAVY, padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 12px rgba(0,0,0,.2)" }}>
        <span style={{ color: "#fff", fontFamily: SF, fontSize: 18, fontWeight: 600 }}>South Shore Lifeguards</span>
        <Btn col={OCEAN} onClick={() => go()} style={{ padding: "8px 18px", fontSize: 12 }}>Book Now</Btn>
      </nav>

      {/* HERO */}
      <div style={{ background: `linear-gradient(155deg, #071528 0%, #0d3461 55%, #0a2f55 100%)`, padding: "56px 24px 90px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 240, height: 240, borderRadius: "50%", background: "rgba(2,132,199,.07)" }} />
        <div style={{ position: "absolute", bottom: 20, left: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(2,132,199,.05)" }} />
        <svg viewBox="0 0 1200 80" style={{ position: "absolute", bottom: -1, left: 0, width: "100%", height: 50 }} preserveAspectRatio="none">
          <path d="M0,40 C150,80 300,0 450,40 C600,80 750,0 900,40 C1050,80 1150,20 1200,40 L1200,80 L0,80 Z" fill={SAND} />
        </svg>
        <div style={{ maxWidth: 580, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,.1)", borderRadius: 20, padding: "5px 14px", marginBottom: 22, border: "1px solid rgba(255,255,255,.15)" }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: "#7dd3fc", letterSpacing: ".1em", textTransform: "uppercase" }}>Freeport · Baldwin · Merrick · South Shore</span>
          </div>
          <h1 style={{ fontSize: 46, fontWeight: 300, fontFamily: SF, color: "#fff", margin: "0 0 14px", lineHeight: 1.1, letterSpacing: "-.01em" }}>
            Certified Lifeguards<br /><em style={{ fontStyle: "italic", fontWeight: 500 }}>For Your Party</em>
          </h1>
          <p style={{ fontSize: 14, color: "#93c5fd", lineHeight: 1.75, margin: "0 0 30px", fontWeight: 300 }}>
            Three Red Cross-certified lifeguards, locally based and available this summer.<br />
            Keep your guests safe — and your event worry-free.
          </p>
          <Btn col={OCEAN} onClick={() => go()} style={{ padding: "14px 36px", fontSize: 14, borderRadius: 10, boxShadow: "0 4px 16px rgba(2,132,199,.4)" }}>
            Check Availability &amp; Book →
          </Btn>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "44px 24px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: OCEAN, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 8 }}>Simple Process</div>
          <h2 style={{ fontSize: 30, fontWeight: 500, fontFamily: SF, color: NAVY, margin: 0 }}>How it works</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
          {[
            { n: "1", bg: "#dbeafe", tc: OCEAN, t: "Browse Availability", d: "Check each lifeguard's calendar and tap a date to see who's free." },
            { n: "2", bg: "#d1fae5", tc: "#047857", t: "Select & Message", d: "Pick your guard(s), set hours, and send a direct message to discuss rates." },
            { n: "3", bg: "#fef3c7", tc: "#b45309", t: "Confirm & Relax", d: "Get confirmed, then enjoy your event with professional safety on deck." },
          ].map(({ n, bg, tc, t, d }) => (
            <div key={n} style={{ background: "#fff", borderRadius: 14, padding: 20, textAlign: "center", boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: tc, margin: "0 auto 12px", fontFamily: SF }}>{n}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: NAVY, marginBottom: 6, fontFamily: SF }}>{t}</div>
              <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.6 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>

      {/* TEAM */}
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "20px 24px 52px" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: OCEAN, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 8 }}>Available This Month</div>
          <h2 style={{ fontSize: 32, fontWeight: 500, fontFamily: SF, color: NAVY, margin: 0 }}>Meet the Team</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(275px,1fr))", gap: 20 }}>
          {GUARDS.map(g => (
            <div key={g.id} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,.06),0 4px 20px rgba(0,0,0,.07)", display: "flex", flexDirection: "column" }}>
              <div style={{ height: 4, background: g.color }} />
              <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: g.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, fontWeight: 600, color: g.color, fontFamily: SF, flexShrink: 0 }}>{g.ini}</div>
                  <div>
                    <div style={{ fontSize: 21, fontWeight: 600, fontFamily: SF, color: NAVY, lineHeight: 1 }}>{g.name}</div>
                    <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 3, fontWeight: 700, letterSpacing: ".04em" }}>CERTIFIED LIFEGUARD</div>
                  </div>
                </div>
                <p style={{ fontSize: 12, color: "#475569", lineHeight: 1.65, margin: "0 0 12px" }}>{g.bio}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 16 }}>
                  {g.cert.map(c => <span key={c} style={{ background: g.bg, color: g.color, fontSize: 9, fontWeight: 700, padding: "3px 8px", borderRadius: 20, letterSpacing: ".02em" }}>{c}</span>)}
                </div>
                <div style={{ marginBottom: 16, flex: 1 }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 8 }}>May 2026 Availability — tap to select</div>
                  <Cal guard={g} sel={cs[g.id]} onPick={d => setCs(prev => ({ ...prev, [g.id]: d }))} sm />
                  {cs[g.id] && <div style={{ marginTop: 8, fontSize: 10, fontWeight: 700, color: g.color }}>May {cs[g.id]} selected</div>}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <Btn col={g.color} onClick={() => go(g.id, cs[g.id])} style={{ padding: "10px 0", borderRadius: 8, fontSize: 11 }}>Book {g.name}</Btn>
                  <button onClick={() => setProf(g)} style={{ padding: "10px 0", borderRadius: 8, fontSize: 11, fontWeight: 700, fontFamily: NF, cursor: "pointer", border: `1.5px solid ${g.color}`, background: "transparent", color: g.color, letterSpacing: ".02em" }}>View Profile</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ background: NAVY, padding: "28px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 18, fontWeight: 500, fontFamily: SF, color: "#fff", marginBottom: 6 }}>South Shore Lifeguards</div>
        <div style={{ fontSize: 11, color: "#4e7ab5", marginBottom: 4 }}>Serving Freeport, Baldwin, Merrick &amp; the South Shore · Est. 2026</div>
        <div style={{ fontSize: 10, color: "#2d4a72" }}>All guards are Red Cross certified · Available May–September · © 2026</div>
      </div>
    </div>
  );
}
