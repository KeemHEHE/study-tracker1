import { useState, useEffect } from "react";

const SCHEDULE = [
  {
    week: "Week 1 — Cover All Topics",
    subtitle: "Jun 27 – Jul 3",
    color: "#1d4ed8",
    days: [
      {
        date: "Friday, Jun 27 ⭐",
        sessions: [
          { subject: "CALC", time: "10:30am–12:30pm", topic: "Topic 2: Derivatives", task: "Chain, Product, Quotient rules. Solve 5 exam-style problems. Write every step." },
          { subject: "ARCH", time: "1:30–3:30pm", topic: "Week 12: Memory & Cache", task: "Cache mapping (direct, associative, set-associative). Understand replacement algorithms & write policy." },
        ]
      },
      {
        date: "Saturday, Jun 28 ⭐",
        sessions: [
          { subject: "CALC", time: "9:00–11:30am", topic: "Topic 3: Integration", task: "u-substitution + definite integrals. Do 5 problems each type. Check limits of integration." },
          { subject: "ARCH", time: "2:00–4:30pm", topic: "Week 13: I/O Interfacing", task: "Compare programmed I/O vs interrupt-driven vs DMA. Know when each is used. USB/SCSI case studies." },
        ]
      },
      {
        date: "Sunday, Jun 29 ⭐",
        sessions: [
          { subject: "CALC", time: "9:00–11:30am", topic: "Topic 4: Probability (Discrete)", task: "Binomial & Poisson distributions. Practice P(X=k), mean, variance. Draw distribution tables." },
          { subject: "ARCH", time: "2:00–4:30pm", topic: "Week 14: Multiprocessing", task: "Flynn's taxonomy, cache coherence, multi-threading, GPU basics, superscalar processors." },
        ]
      },
      {
        date: "Monday, Jun 30",
        sessions: [
          { subject: "CALC", time: "12:00–1:30pm", topic: "Topic 4: Probability (Continuous)", task: "Normal distribution, Z-scores, standardising. Past year style problems." },
          { subject: "ARCH", time: "3:00–4:30pm", topic: "Week 1–4 Review", task: "Logic gates, K-map simplification, flip-flops (D, JK, T). Solve practice problems." },
        ]
      },
      {
        date: "Tuesday, Jul 1",
        sessions: [
          { subject: "CALC", time: "10:00am–12:00pm", topic: "Topic 5: Sampling Distributions", task: "Central Limit Theorem, sampling dist of mean. Know when to use Z vs t-distribution." },
          { subject: "ARCH", time: "1:00–2:00pm", topic: "Week 5–7 Review", task: "Shift registers, numeric codes, integer & floating-point representation." },
        ]
      },
      {
        date: "Wednesday, Jul 2",
        sessions: [
          { subject: "CALC", time: "12:30–2:00pm", topic: "Topic 6: Estimation", task: "Confidence intervals for mean (Z and t). Practice constructing CI step by step." },
          { subject: "ARCH", time: "2:30–4:00pm", topic: "Week 8–11 Review", task: "CPU structure, pipelining hazards (data/control/structural), ISA, addressing modes, ARM assembly." },
        ]
      },
      {
        date: "Thursday, Jul 3",
        sessions: [
          { subject: "CALC", time: "4:30–6:00pm", topic: "Topic 7: Hypothesis Testing", task: "Z-test and t-test. Full hypothesis test: state H0, H1, test stat, p-value, conclusion." },
          { subject: "ARCH", time: "12:00–1:30pm", topic: "Full Arch Sweep", task: "Skim all 14 weeks. Mark any topic you feel unsure about — this is your drill list for Week 2." },
        ]
      },
    ]
  },
  {
    week: "Week 2 — Drill & Simulate",
    subtitle: "Jul 4 – Jul 10",
    color: "#7c3aed",
    days: [
      {
        date: "Friday, Jul 4 ⭐",
        sessions: [
          { subject: "CALC", time: "10:30am–12:30pm", topic: "Mixed Topics 2–4 (timed)", task: "Mixed problem set: derivatives + integration + probability. No notes. Time each question." },
          { subject: "ARCH", time: "1:30–3:30pm", topic: "Drill: Logic Circuits", task: "K-map, flip-flops, counters. Redo any problems you got wrong in Week 1." },
        ]
      },
      {
        date: "Saturday, Jul 5 ⭐",
        sessions: [
          { subject: "CALC", time: "9:00–11:30am", topic: "Past Year Paper (full)", task: "Sit full timed Calc/Stats paper. Exam conditions. Mark honestly. List every mistake." },
          { subject: "ARCH", time: "2:00–4:30pm", topic: "Past Year Paper (full)", task: "Sit full timed Arch paper. Exam conditions. Mark honestly. List every mistake." },
        ]
      },
      {
        date: "Sunday, Jul 6 ⭐",
        sessions: [
          { subject: "CALC", time: "9:00–11:30am", topic: "Fix Saturday Mistakes", task: "Only study topics you got wrong. Go deep on those only. Understand the method, not just the answer." },
          { subject: "ARCH", time: "2:00–4:30pm", topic: "Fix Saturday Mistakes", task: "Only study topics you got wrong. Understand why you got it wrong before moving on." },
        ]
      },
      {
        date: "Monday, Jul 7",
        sessions: [
          { subject: "CALC", time: "12:00–1:30pm", topic: "Topic 4: Harder Problems", task: "Attempt harder distribution problems. Mixed discrete + continuous in one session." },
          { subject: "ARCH", time: "3:00–4:30pm", topic: "Cache Memory Deep-Dive", task: "Practice all 3 mapping functions with worked examples. Know write-back vs write-through." },
        ]
      },
      {
        date: "Tuesday, Jul 8",
        sessions: [
          { subject: "CALC", time: "10:00am–12:00pm", topic: "Topics 6 & 7 Combined Drill", task: "Alternate CI and hypothesis test problems. Mixed scenarios (one-tail, two-tail, proportion)." },
          { subject: "ARCH", time: "1:00–2:00pm", topic: "Assembly & Addressing Modes", task: "Trace short ARM or x86 assembly. Know all addressing modes by name and example." },
        ]
      },
      {
        date: "Wednesday, Jul 9",
        sessions: [
          { subject: "CALC", time: "12:30–2:00pm", topic: "Full Mixed Paper (timed)", task: "All topics 2–7. Exam conditions. No notes. Mark and review immediately after." },
          { subject: "ARCH", time: "2:30–4:00pm", topic: "Full Mixed Paper (timed)", task: "All 14 weeks. Exam conditions. No notes. Mark and identify remaining gaps." },
        ]
      },
      {
        date: "Thursday, Jul 10",
        sessions: [
          { subject: "CALC", time: "4:30–6:00pm", topic: "Fix Wednesday Mistakes", task: "Last deep-dive on any Calc topic still weak. Focus on method marks — write every step." },
          { subject: "ARCH", time: "12:00–1:30pm", topic: "Fix Wednesday Mistakes", task: "Final review of any weak Arch topic. Pipelining diagrams, cache worked examples." },
        ]
      },
    ]
  },
  {
    week: "Week 3 — Arch Final Push",
    subtitle: "Jul 11 – Jul 15  |  Arch exam Jul 16",
    color: "#b45309",
    days: [
      {
        date: "Friday, Jul 11 ⭐",
        sessions: [
          { subject: "ARCH", time: "10:30am–12:30pm", topic: "Arch Heavy Revision", task: "Go through all weak topics from your drill list. Focus on pipelining, cache, I/O, ISA." },
          { subject: "ARCH", time: "1:30–3:30pm", topic: "Arch Past Year Paper (timed)", task: "Full past year paper under exam conditions. Mark it. List every mistake immediately after." },
        ]
      },
      {
        date: "Saturday, Jul 12 ⭐",
        sessions: [
          { subject: "ARCH", time: "9:00–11:30am", topic: "Fix Friday Mistakes", task: "Only drill topics you got wrong in Friday's paper. Understand the why, not just the answer." },
          { subject: "ARCH", time: "2:00–4:30pm", topic: "Arch Weak Topics Final Drill", task: "Flynn's taxonomy, cache coherence, DMA, multiprocessing. Do short exam-style questions." },
        ]
      },
      {
        date: "Sunday, Jul 13 ⭐",
        sessions: [
          { subject: "ARCH", time: "9:00–11:30am", topic: "Arch Full Revision Run", task: "Quick sweep of all 14 weeks. Read notes, key diagrams, definitions. No new problems." },
          { subject: "ARCH", time: "2:00–3:30pm", topic: "Arch Formula & Concept Sheet", task: "Write out your own 1-page summary of every key concept. Writing it reinforces memory." },
        ]
      },
      {
        date: "Monday, Jul 14",
        sessions: [
          { subject: "ARCH", time: "12:00–1:30pm", topic: "Arch Light Revision", task: "Read through your 1-page summary. Do 3–4 short questions only. Keep it easy today." },
          { subject: "ARCH", time: "3:00–4:00pm", topic: "Arch Last Look", task: "Review pipelining diagrams and cache mapping one final time. Then stop. Rest tonight." },
        ]
      },
      {
        date: "Tuesday, Jul 15 — Rest Day",
        sessions: [
          { subject: "ARCH", time: "Morning", topic: "Light read only", task: "Glance at your summary sheet. No heavy studying. Eat well, sleep by 10pm. Exam is tomorrow." },
          { subject: "ARCH", time: "Evening", topic: "Prepare for exam", task: "Pack your stationery. Set your alarm. Sleep early. Your brain needs rest to perform." },
        ]
      },
    ]
  },
  {
    week: "🎯 Exam Days",
    subtitle: "Jul 16 & Jul 18",
    color: "#dc2626",
    days: [
      {
        date: "Wednesday, Jul 16 — ARCH EXAM 🎯",
        sessions: [
          { subject: "ARCH", time: "Exam Day", topic: "Computer Architecture Final", task: "Show every step. Read each question fully before answering. Manage your time. You've got this." },
          { subject: "CALC", time: "After exam", topic: "Switch to Calc mode", task: "After Arch exam, do a light Calc/Stats review tonight. Topics 2–7 quick sweep. 1.5 hours max." },
        ]
      },
      {
        date: "Thursday, Jul 17 — Calc Final Push",
        sessions: [
          { subject: "CALC", time: "9:00–11:30am", topic: "Calc Full Revision", task: "All topics 2–7. Focus on any weak areas. Do 2–3 exam-style problems per topic." },
          { subject: "CALC", time: "2:00–4:00pm", topic: "Past Year Paper (timed)", task: "Full timed Calc/Stats paper. Mark it. Fix any mistakes. Then rest. Exam is tomorrow." },
        ]
      },
      {
        date: "Friday, Jul 18 — CALC EXAM 🎯",
        sessions: [
          { subject: "CALC", time: "Exam Day", topic: "Calculus & Statistics Final", task: "Show every step. Name every rule. Check your answers if time allows. You've prepared well." },
          { subject: "CALC", time: "After exam", topic: "DONE! 🎉", task: "Both exams complete. Rest, celebrate, and trust that the work you put in will show in your results." },
        ]
      },
    ]
  }
];

const subjectColors = {
  CALC: { bg: "#fef2f2", border: "#ef4444", text: "#b91c1c", badge: "#fee2e2" },
  ARCH: { bg: "#f0fdf4", border: "#22c55e", text: "#15803d", badge: "#dcfce7" },
};

const STORAGE_KEY = "adam-study-tracker-v2";

export default function StudyTracker() {
  const totalSessions = SCHEDULE.flatMap(w => w.days.flatMap(d => d.sessions)).length;
  const [checked, setChecked] = useState({});
  const [notes, setNotes] = useState({});
  const [editingNote, setEditingNote] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (data.checked) setChecked(data.checked);
        if (data.notes) setNotes(data.notes);
      }
    } catch (e) {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ checked, notes }));
    } catch (e) {}
  }, [checked, notes, loaded]);

  const doneCount = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((doneCount / totalSessions) * 100);

  function toggle(id) { setChecked(prev => ({ ...prev, [id]: !prev[id] })); }
  function openNote(id) { setEditingNote(id); setNoteText(notes[id] || ""); }
  function saveNote() {
    if (editingNote) { setNotes(prev => ({ ...prev, [editingNote]: noteText })); setEditingNote(null); }
  }
  function deleteNote(id) {
    setNotes(prev => { const next = { ...prev }; delete next[id]; return next; });
    setEditingNote(null);
  }

  if (!loaded) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", fontFamily: "system-ui", color: "#64748b" }}>
      Loading your progress...
    </div>
  );

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: "#f8fafc", minHeight: "100vh", padding: "24px 16px" }}>
      {/* Header */}
      <div style={{ maxWidth: 860, margin: "0 auto 28px" }}>
        <div style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #1d4ed8 100%)", borderRadius: 16, padding: "28px 32px", color: "#fff" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", opacity: 0.7, marginBottom: 6 }}>MMU · CMA6154 & CSN6114</div>
              <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: -0.5 }}>Adam's Final Exam Tracker</h1>
              <div style={{ marginTop: 4, opacity: 0.8, fontSize: 14 }}>Jun 27 – Jul 18 · Arch: Jul 16 · Calc: Jul 18</div>
            </div>
            <div style={{ fontSize: 12, padding: "4px 12px", borderRadius: 99, background: "rgba(34,197,94,0.2)", color: "#86efac", flexShrink: 0, marginTop: 4 }}>
              ✓ auto-saved
            </div>
          </div>
          <div style={{ marginTop: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8, opacity: 0.9 }}>
              <span>{doneCount} of {totalSessions} sessions done</span>
              <span style={{ fontWeight: 700 }}>{pct}%</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 99, height: 10 }}>
              <div style={{ background: pct === 100 ? "#22c55e" : "#60a5fa", borderRadius: 99, height: 10, width: `${pct}%`, transition: "width 0.4s ease" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Schedule */}
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        {SCHEDULE.map((week, wi) => {
          const weekSessions = week.days.flatMap(d => d.sessions);
          const weekDone = weekSessions.filter((_, si) => {
            const id = `${wi}-${Math.floor(si / 2)}-${si % 2}`;
            return checked[id];
          }).length;

          return (
            <div key={wi} style={{ marginBottom: 32 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 4, height: 32, borderRadius: 99, background: week.color }} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: 18, color: week.color }}>{week.week}</div>
                  <div style={{ fontSize: 13, color: "#64748b" }}>{week.subtitle} · {weekDone}/{weekSessions.length} done</div>
                </div>
              </div>

              {week.days.map((day, di) => (
                <div key={di} style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#374151", padding: "6px 12px", background: day.date.includes("EXAM") ? "#fee2e2" : "#e2e8f0", borderRadius: 8, marginBottom: 8, display: "inline-block" }}>
                    {day.date}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {day.sessions.map((s, si) => {
                      const id = `${wi}-${di}-${si}`;
                      const done = !!checked[id];
                      const col = subjectColors[s.subject];
                      const hasNote = !!notes[id];
                      const isExam = s.topic.includes("Final") || s.topic.includes("EXAM") || s.topic.includes("DONE");

                      return (
                        <div key={si} style={{
                          background: isExam ? "#fff7ed" : done ? "#f1f5f9" : "#fff",
                          border: `1.5px solid ${isExam ? "#f97316" : done ? "#cbd5e1" : col.border}`,
                          borderRadius: 12, padding: "14px 16px",
                          display: "flex", gap: 14, alignItems: "flex-start",
                          opacity: done ? 0.65 : 1, transition: "all 0.2s"
                        }}>
                          <button onClick={() => toggle(id)} style={{
                            width: 24, height: 24, borderRadius: 6,
                            border: `2px solid ${done ? "#94a3b8" : isExam ? "#f97316" : col.border}`,
                            background: done ? "#94a3b8" : "#fff", flexShrink: 0, cursor: "pointer",
                            display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1
                          }}>
                            {done && <span style={{ color: "#fff", fontSize: 14, fontWeight: 700, lineHeight: 1 }}>✓</span>}
                          </button>

                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 4 }}>
                              <span style={{ background: col.badge, color: col.text, fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 99, letterSpacing: 1 }}>
                                {s.subject}
                              </span>
                              <span style={{ fontSize: 12, color: "#64748b" }}>{s.time}</span>
                              {hasNote && <span style={{ fontSize: 11, color: "#7c3aed", background: "#f3e8ff", padding: "1px 7px", borderRadius: 99 }}>📝 note</span>}
                            </div>
                            <div style={{ fontWeight: 700, fontSize: 15, color: done ? "#94a3b8" : isExam ? "#c2410c" : "#1e293b", textDecoration: done ? "line-through" : "none", marginBottom: 3 }}>
                              {s.topic}
                            </div>
                            <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.5 }}>{s.task}</div>
                            {notes[id] && (
                              <div style={{ marginTop: 8, background: "#faf5ff", border: "1px solid #e9d5ff", borderRadius: 8, padding: "8px 12px", fontSize: 13, color: "#6b21a8" }}>
                                📝 {notes[id]}
                              </div>
                            )}
                          </div>

                          <button onClick={() => openNote(id)} style={{ flexShrink: 0, background: "none", border: "1px solid #e2e8f0", borderRadius: 8, padding: "4px 10px", cursor: "pointer", fontSize: 13, color: "#64748b" }}>
                            {hasNote ? "edit note" : "+ note"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          );
        })}

        <div style={{ textAlign: "center", padding: "20px 0 8px", fontSize: 13, color: "#94a3b8", fontStyle: "italic" }}>
          Show every step. Friday is sacred. Arch Jul 16 · Calc Jul 18. You've got this, Adam.
        </div>
      </div>

      {editingNote && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999, padding: 16 }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 24, width: "100%", maxWidth: 420 }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 12, color: "#1e293b" }}>Add a note</div>
            <textarea
              value={noteText}
              onChange={e => setNoteText(e.target.value)}
              placeholder="e.g. still struggling with u-substitution limits, redo tomorrow..."
              style={{ width: "100%", minHeight: 100, padding: 12, borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, resize: "vertical", boxSizing: "border-box", fontFamily: "inherit" }}
              autoFocus
            />
            <div style={{ display: "flex", gap: 10, marginTop: 14, justifyContent: "space-between" }}>
              {notes[editingNote] && (
                <button onClick={() => deleteNote(editingNote)} style={{ padding: "8px 18px", borderRadius: 8, border: "1px solid #fecaca", background: "#fff", cursor: "pointer", fontSize: 14, color: "#ef4444" }}>
                  Delete note
                </button>
              )}
              <div style={{ display: "flex", gap: 10, marginLeft: "auto" }}>
                <button onClick={() => setEditingNote(null)} style={{ padding: "8px 18px", borderRadius: 8, border: "1px solid #e2e8f0", background: "#fff", cursor: "pointer", fontSize: 14 }}>Cancel</button>
                <button onClick={saveNote} style={{ padding: "8px 18px", borderRadius: 8, border: "none", background: "#1d4ed8", color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
