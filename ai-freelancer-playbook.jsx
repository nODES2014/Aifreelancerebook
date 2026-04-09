import { useState } from "react";

const sections = [
  {
    id: "identity",
    icon: "⚡",
    label: "Your Identity",
    title: "Who You Are & What You Sell",
    color: "#00FF94",
    content: [
      {
        type: "hero",
        text: "AI Automation Consultant",
        sub: "You save businesses time and cut costs using AI-powered automation."
      },
      {
        type: "pitch",
        label: "Your One-Line Pitch",
        text: "\"I help real estate brokerages stop losing leads and cut manual work by 50% using AI automation and CRM systems.\""
      },
      {
        type: "list",
        label: "Your Skill Stack (say these out loud with confidence)",
        items: [
          "GoHighLevel (GHL) — CRM setup, pipelines, automations",
          "Zapier & n8n — workflow automation between apps",
          "Digital Marketing — funnels, campaigns, lead gen",
          "AI Integration — automating repetitive tasks with AI"
        ]
      },
      {
        type: "note",
        text: "Never say 'I do GHL setups.' Say 'I help brokerages close more deals by making their follow-up automatic and instant.'"
      }
    ]
  },
  {
    id: "niche",
    icon: "🎯",
    label: "Your Niche",
    title: "Who To Target First",
    color: "#FFD600",
    content: [
      {
        type: "primary",
        label: "Primary Target",
        title: "Real Estate Brokerages (Mid-Size)",
        points: [
          "10–50 agents, have budget, feel lead loss pain daily",
          "GHL was literally built for real estate",
          "Easy ROI: 1 extra closed deal pays for your entire fee",
          "Tons of them still using spreadsheets or nothing"
        ]
      },
      {
        type: "secondary",
        label: "Secondary Targets (expand later)",
        items: ["Mortgage brokers", "Insurance agencies", "Marketing agencies (white-label)", "Med spas & clinics"]
      },
      {
        type: "note",
        text: "Start with one niche only. Master the pitch, get 2–3 wins, then expand. Trying to serve everyone = serving no one."
      }
    ]
  },
  {
    id: "offer",
    icon: "📦",
    label: "Packages & Pricing",
    title: "Your Offers",
    color: "#FF6B35",
    content: [
      {
        type: "packages",
        items: [
          {
            name: "Starter",
            price: "$1,500 – $2,500",
            tag: "One-time",
            desc: "Perfect entry offer. Easy yes.",
            includes: [
              "GHL account setup",
              "CRM pipeline configuration",
              "Basic lead follow-up automation",
              "1 email/SMS sequence",
              "1-week support"
            ]
          },
          {
            name: "Growth",
            price: "$3,000 – $5,000",
            tag: "One-time",
            desc: "Your main offer. Best margin.",
            includes: [
              "Everything in Starter",
              "Full AI follow-up sequences",
              "Zapier/n8n workflow automation",
              "Lead source integrations",
              "Team training (1 session)",
              "2-week support"
            ]
          },
          {
            name: "Retainer",
            price: "$1,000 – $2,000/mo",
            tag: "Monthly",
            desc: "Your income stability. Pitch after project.",
            includes: [
              "Ongoing automation management",
              "Monthly optimization",
              "New workflows as needed",
              "Priority support",
              "Monthly performance report"
            ]
          }
        ]
      },
      {
        type: "note",
        text: "Goal: 3–4 retainer clients = full-time income replaced. Always pitch the retainer after every project — 'I can manage and optimize this for you monthly so it keeps improving.'"
      }
    ]
  },
  {
    id: "coldcall",
    icon: "📞",
    label: "Cold Call Script",
    title: "What To Say On The Phone",
    color: "#A78BFA",
    content: [
      {
        type: "script",
        steps: [
          {
            label: "Opening (0–10 sec)",
            text: "\"Hi [Name], my name is [Your Name] — I work with real estate brokerages to help them automate their lead follow-up so no deal falls through the cracks. Did I catch you at a bad time?\""
          },
          {
            label: "If they say 'what is this about?' (10–30 sec)",
            text: "\"Sure — I basically set up a system that automatically contacts every new lead within 60 seconds, follows up for weeks without your agents lifting a finger, and organizes everything in a CRM. I helped [Client Type] do this recently and they recovered leads they were losing. I just wanted to see if that's something on your radar.\""
          },
          {
            label: "Soft Ask (30–45 sec)",
            text: "\"I'm not trying to sell you anything today — I just want to ask a couple questions and see if there's even a fit. Do you have 10 minutes this week or next?\""
          },
          {
            label: "If they say NO",
            text: "\"No worries at all. Can I send you a quick 2-minute case study over email or LinkedIn so you have it when the time is right?\" → Then follow up in 30 days."
          },
          {
            label: "If they say YES",
            text: "Book a 20-min discovery call. Send a calendar link immediately after the call ends."
          }
        ]
      },
      {
        type: "note",
        text: "Call 20–30 brokerages per day. Expect 5–10% to agree to a call. That's 1–3 discovery calls per day from cold calls alone."
      }
    ]
  },
  {
    id: "linkedin",
    icon: "💼",
    label: "LinkedIn Outreach",
    title: "LinkedIn DM & Profile",
    color: "#38BDF8",
    content: [
      {
        type: "profile",
        label: "Your LinkedIn Headline",
        text: "AI Automation Consultant | I help real estate brokerages cut manual work & close more deals with GHL + AI"
      },
      {
        type: "script",
        steps: [
          {
            label: "Connection Request Note",
            text: "\"Hi [Name], I help real estate brokerages automate their lead follow-up using GHL and AI — saved one client 15 hrs/week recently. Thought it might be relevant. Happy to connect!\""
          },
          {
            label: "First DM after connecting (Day 2)",
            text: "\"Thanks for connecting [Name]! Quick question — is lead follow-up something your team handles manually right now, or do you have a system in place? Just curious where most brokerages are at.\""
          },
          {
            label: "Follow-up if no reply (Day 5)",
            text: "\"Hey [Name] — I put together a short case study on how I helped a brokerage recover 30% of their cold leads using automation. Happy to send it over if useful — no pitch, just the breakdown.\""
          }
        ]
      },
      {
        type: "note",
        text: "Send 15–20 connection requests per day. Follow up twice before moving on. LinkedIn + cold call together is your most powerful combo."
      }
    ]
  },
  {
    id: "discovery",
    icon: "🔍",
    label: "Discovery Call",
    title: "The Sales Call That Closes",
    color: "#F472B6",
    content: [
      {
        type: "list",
        label: "Discovery Call Flow (20–30 min)",
        items: [
          "1. Build rapport — 'How's business going lately?' (2 min)",
          "2. Find the pain — 'How are you currently handling new leads?' (5 min)",
          "3. Quantify the pain — 'How many leads do you get monthly? What % convert?' (5 min)",
          "4. Present your solution — show a quick Loom or screen share of GHL (5 min)",
          "5. Share your case study — 'Here's what I did for a similar brokerage' (3 min)",
          "6. Make the offer — present Starter or Growth package (3 min)",
          "7. Close — 'Does this make sense for where you're at right now?' (2 min)"
        ]
      },
      {
        type: "pitch",
        label: "Closing Line That Works",
        text: "\"Most brokerages I talk to are losing 20–40% of their leads just because follow-up is slow or inconsistent. This system fixes that in 2 weeks. Worst case, you get your time back. Best case, you close deals you were losing.\""
      },
      {
        type: "note",
        text: "Always send a proposal within 2 hours of the call. Strike while the iron is hot."
      }
    ]
  },
  {
    id: "proof",
    icon: "🏆",
    label: "Case Study",
    title: "How To Present Your Proof",
    color: "#34D399",
    content: [
      {
        type: "list",
        label: "Structure Your Case Study Like This",
        items: [
          "BEFORE: 'Client was manually following up with leads, losing 30% due to slow response'",
          "WHAT I DID: 'Set up GHL CRM with automated follow-up sequences triggered within 60 seconds of lead entry'",
          "AFTER: 'Response time dropped from hours to seconds. Team saved 12 hours/week'",
          "RESULT: 'Client recovered an estimated $X in leads within the first month'"
        ]
      },
      {
        type: "list",
        label: "Where To Use Your Case Study",
        items: [
          "LinkedIn post (do this immediately — one post = inbound leads)",
          "PDF one-pager to send after cold calls",
          "Loom video walkthrough (2–3 min, very powerful)",
          "Your website or portfolio page"
        ]
      },
      {
        type: "note",
        text: "If your case study doesn't have hard numbers, add time estimates: 'saved approximately 10 hrs/week' or 'leads now contacted 50x faster.' Specificity builds trust."
      }
    ]
  },
  {
    id: "timeline",
    icon: "📅",
    label: "90-Day Plan",
    title: "Your Path to Full-Time Income",
    color: "#FB923C",
    content: [
      {
        type: "timeline",
        phases: [
          {
            phase: "Month 1",
            title: "Build & Launch",
            goal: "Land first paying client",
            tasks: [
              "Optimize LinkedIn profile with new headline",
              "Reframe case study around ROI and time saved",
              "Build simple 1-page offer doc (PDF)",
              "Start 20 cold calls/day + 15 LinkedIn requests/day",
              "Target: 1 closed client at $1,500–$2,500"
            ]
          },
          {
            phase: "Month 2",
            title: "Validate & Repeat",
            goal: "Get to $5,000/month",
            tasks: [
              "Deliver Month 1 project, get testimonial",
              "Pitch retainer to first client",
              "Post case study on LinkedIn",
              "Continue outreach, now with more social proof",
              "Target: 2 active clients or 1 retainer + 1 project"
            ]
          },
          {
            phase: "Month 3",
            title: "Scale to Full-Time",
            goal: "Replace full-time income",
            tasks: [
              "3–4 retainer clients at $1,000–$2,000/mo",
              "Referrals from happy clients start coming in",
              "Raise prices on new projects",
              "Consider a simple website",
              "Target: $4,000–$8,000/month recurring"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "mindset",
    icon: "🧠",
    label: "Mindset",
    title: "What Will Make or Break You",
    color: "#E879F9",
    content: [
      {
        type: "list",
        label: "Rules to Live By",
        items: [
          "Consistency beats talent — 20 calls/day for 30 days beats 200 calls one day",
          "Every 'no' is data — find the pattern and adjust your pitch",
          "Speed wins — reply to every lead within 5 minutes, always",
          "Deliver 10x what they paid for on your first client — referrals are everything",
          "Price is never the real objection — value clarity is"
        ]
      },
      {
        type: "pitch",
        label: "The Truth About Cold Calling",
        text: "\"You will get rejected 95% of the time. That is not failure — that is the job. 5 yeses out of 100 calls is a great conversion rate. Make the 100 calls.\""
      },
      {
        type: "note",
        text: "Track everything in a spreadsheet: calls made, conversations had, meetings booked, proposals sent, closed. Your numbers tell you exactly where to improve."
      }
    ]
  }
];

export default function Playbook() {
  const [active, setActive] = useState("identity");
  const current = sections.find(s => s.id === active);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      fontFamily: "'Georgia', serif",
      color: "#E8E8E0",
      display: "flex",
      flexDirection: "column"
    }}>
      {/* Header */}
      <div style={{
        padding: "2rem 2rem 1rem",
        borderBottom: "1px solid #1E1E2E",
        background: "#0D0D15"
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.25rem" }}>
            <span style={{ fontSize: "1.5rem" }}>⚡</span>
            <span style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#00FF94", textTransform: "uppercase", fontFamily: "monospace" }}>AI Automation Freelancer</span>
          </div>
          <h1 style={{
            fontSize: "clamp(1.5rem, 4vw, 2.2rem)",
            fontWeight: 700,
            margin: 0,
            lineHeight: 1.2,
            letterSpacing: "-0.02em"
          }}>
            Your Complete Success Playbook
          </h1>
          <p style={{ color: "#666", margin: "0.4rem 0 0", fontSize: "0.9rem", fontFamily: "monospace" }}>
            From zero clients → full-time income replacement
          </p>
        </div>
      </div>

      {/* Nav */}
      <div style={{
        overflowX: "auto",
        borderBottom: "1px solid #1E1E2E",
        background: "#0D0D15",
        WebkitOverflowScrolling: "touch"
      }}>
        <div style={{
          display: "flex",
          gap: 0,
          padding: "0 2rem",
          maxWidth: 900,
          margin: "0 auto",
          minWidth: "max-content"
        }}>
          {sections.map(s => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              style={{
                padding: "0.85rem 1rem",
                background: "transparent",
                border: "none",
                borderBottom: active === s.id ? `2px solid ${s.color}` : "2px solid transparent",
                color: active === s.id ? s.color : "#555",
                cursor: "pointer",
                fontSize: "0.75rem",
                fontFamily: "monospace",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                gap: "0.35rem"
              }}
            >
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: "2rem", maxWidth: 900, margin: "0 auto", width: "100%" }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <div style={{
            display: "inline-block",
            background: current.color + "18",
            border: `1px solid ${current.color}40`,
            borderRadius: 6,
            padding: "0.2rem 0.6rem",
            fontSize: "0.7rem",
            fontFamily: "monospace",
            color: current.color,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "0.5rem"
          }}>
            {current.icon} {current.label}
          </div>
          <h2 style={{ margin: 0, fontSize: "clamp(1.3rem, 3vw, 1.8rem)", fontWeight: 700, letterSpacing: "-0.02em" }}>
            {current.title}
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {current.content.map((block, i) => {
            if (block.type === "hero") return (
              <div key={i} style={{
                background: `linear-gradient(135deg, ${current.color}15, ${current.color}05)`,
                border: `1px solid ${current.color}30`,
                borderRadius: 12,
                padding: "1.5rem"
              }}>
                <div style={{ fontSize: "clamp(1.2rem, 3vw, 1.6rem)", fontWeight: 700, color: current.color, marginBottom: "0.5rem" }}>{block.text}</div>
                <div style={{ color: "#A0A0A0", fontSize: "1rem" }}>{block.sub}</div>
              </div>
            );

            if (block.type === "pitch") return (
              <div key={i} style={{
                background: "#13131F",
                border: `1px solid #2A2A3E`,
                borderLeft: `3px solid ${current.color}`,
                borderRadius: "0 8px 8px 0",
                padding: "1.25rem 1.5rem"
              }}>
                {block.label && <div style={{ fontSize: "0.7rem", fontFamily: "monospace", color: current.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>{block.label}</div>}
                <div style={{ fontSize: "1rem", lineHeight: 1.7, color: "#D0D0C8", fontStyle: "italic" }}>{block.text}</div>
              </div>
            );

            if (block.type === "list") return (
              <div key={i} style={{
                background: "#0F0F1A",
                border: "1px solid #1E1E2E",
                borderRadius: 10,
                padding: "1.25rem 1.5rem"
              }}>
                {block.label && <div style={{ fontSize: "0.7rem", fontFamily: "monospace", color: "#666", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.85rem" }}>{block.label}</div>}
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {block.items.map((item, j) => (
                    <li key={j} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", fontSize: "0.9rem", lineHeight: 1.6, color: "#C0C0B8" }}>
                      <span style={{ color: current.color, marginTop: "0.1rem", flexShrink: 0, fontFamily: "monospace" }}>→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );

            if (block.type === "note") return (
              <div key={i} style={{
                background: "#0A0A12",
                border: "1px dashed #2A2A3E",
                borderRadius: 8,
                padding: "0.85rem 1.25rem",
                display: "flex",
                gap: "0.75rem",
                alignItems: "flex-start"
              }}>
                <span style={{ fontSize: "0.9rem", flexShrink: 0 }}>💡</span>
                <span style={{ fontSize: "0.85rem", color: "#888", lineHeight: 1.7, fontFamily: "monospace" }}>{block.text}</span>
              </div>
            );

            if (block.type === "primary") return (
              <div key={i} style={{
                background: `${current.color}10`,
                border: `1px solid ${current.color}35`,
                borderRadius: 10,
                padding: "1.25rem 1.5rem"
              }}>
                <div style={{ fontSize: "0.65rem", fontFamily: "monospace", color: current.color, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.4rem" }}>{block.label}</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.85rem", color: "#E8E8E0" }}>{block.title}</div>
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {block.points.map((p, j) => (
                    <li key={j} style={{ display: "flex", gap: "0.6rem", fontSize: "0.88rem", color: "#B0B0A8", lineHeight: 1.6 }}>
                      <span style={{ color: current.color, fontFamily: "monospace" }}>✓</span>{p}
                    </li>
                  ))}
                </ul>
              </div>
            );

            if (block.type === "secondary") return (
              <div key={i} style={{
                background: "#0F0F1A",
                border: "1px solid #1E1E2E",
                borderRadius: 10,
                padding: "1.25rem 1.5rem"
              }}>
                <div style={{ fontSize: "0.65rem", fontFamily: "monospace", color: "#555", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" }}>{block.label}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {block.items.map((item, j) => (
                    <span key={j} style={{
                      background: "#1A1A28",
                      border: "1px solid #2A2A3E",
                      borderRadius: 20,
                      padding: "0.3rem 0.85rem",
                      fontSize: "0.8rem",
                      color: "#888",
                      fontFamily: "monospace"
                    }}>{item}</span>
                  ))}
                </div>
              </div>
            );

            if (block.type === "packages") return (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {block.items.map((pkg, j) => (
                  <div key={j} style={{
                    background: j === 1 ? `${current.color}12` : "#0F0F1A",
                    border: j === 1 ? `1px solid ${current.color}40` : "1px solid #1E1E2E",
                    borderRadius: 10,
                    padding: "1.25rem 1.5rem",
                    position: "relative"
                  }}>
                    {j === 1 && <div style={{
                      position: "absolute", top: "-1px", right: "1rem",
                      background: current.color, color: "#000",
                      fontSize: "0.6rem", fontFamily: "monospace", fontWeight: 700,
                      letterSpacing: "0.1em", textTransform: "uppercase",
                      padding: "0.2rem 0.6rem", borderRadius: "0 0 6px 6px"
                    }}>RECOMMENDED</div>}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "1.05rem" }}>{pkg.name}</div>
                        <div style={{ fontSize: "0.8rem", color: "#666", fontFamily: "monospace" }}>{pkg.desc}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ color: current.color, fontWeight: 700, fontSize: "1.1rem", fontFamily: "monospace" }}>{pkg.price}</div>
                        <div style={{ fontSize: "0.7rem", color: "#555", fontFamily: "monospace" }}>{pkg.tag}</div>
                      </div>
                    </div>
                    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                      {pkg.includes.map((inc, k) => (
                        <li key={k} style={{ display: "flex", gap: "0.6rem", fontSize: "0.85rem", color: "#A0A09A", lineHeight: 1.5 }}>
                          <span style={{ color: current.color, fontFamily: "monospace", flexShrink: 0 }}>✓</span>{inc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            );

            if (block.type === "script") return (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                {block.steps.map((step, j) => (
                  <div key={j} style={{
                    background: "#0F0F1A",
                    border: "1px solid #1E1E2E",
                    borderRadius: 10,
                    overflow: "hidden"
                  }}>
                    <div style={{
                      background: "#13131F",
                      borderBottom: "1px solid #1E1E2E",
                      padding: "0.5rem 1rem",
                      fontSize: "0.7rem",
                      fontFamily: "monospace",
                      color: current.color,
                      letterSpacing: "0.05em"
                    }}>{step.label}</div>
                    <div style={{ padding: "0.85rem 1rem", fontSize: "0.9rem", lineHeight: 1.7, color: "#C8C8C0", fontStyle: "italic" }}>
                      {step.text}
                    </div>
                  </div>
                ))}
              </div>
            );

            if (block.type === "profile") return (
              <div key={i} style={{
                background: "#0F0F1A",
                border: "1px solid #1E1E2E",
                borderRadius: 10,
                padding: "1.25rem 1.5rem"
              }}>
                <div style={{ fontSize: "0.65rem", fontFamily: "monospace", color: "#555", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem" }}>{block.label}</div>
                <div style={{ fontSize: "1rem", color: current.color, fontWeight: 600 }}>{block.text}</div>
              </div>
            );

            if (block.type === "timeline") return (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {block.phases.map((phase, j) => (
                  <div key={j} style={{
                    background: "#0F0F1A",
                    border: "1px solid #1E1E2E",
                    borderRadius: 10,
                    padding: "1.25rem 1.5rem",
                    borderLeft: `3px solid ${current.color}`
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.85rem", flexWrap: "wrap", gap: "0.4rem" }}>
                      <div>
                        <span style={{ fontSize: "0.7rem", fontFamily: "monospace", color: current.color, letterSpacing: "0.1em", textTransform: "uppercase" }}>{phase.phase}</span>
                        <div style={{ fontWeight: 700, fontSize: "1rem", marginTop: "0.15rem" }}>{phase.title}</div>
                      </div>
                      <div style={{
                        background: current.color + "20",
                        border: `1px solid ${current.color}40`,
                        borderRadius: 20,
                        padding: "0.25rem 0.75rem",
                        fontSize: "0.75rem",
                        fontFamily: "monospace",
                        color: current.color
                      }}>🎯 {phase.goal}</div>
                    </div>
                    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                      {phase.tasks.map((task, k) => (
                        <li key={k} style={{ display: "flex", gap: "0.6rem", fontSize: "0.85rem", color: "#A0A09A", lineHeight: 1.6 }}>
                          <span style={{ color: current.color, fontFamily: "monospace", flexShrink: 0 }}>→</span>{task}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            );

            return null;
          })}
        </div>
      </div>

      {/* Footer nav */}
      <div style={{
        borderTop: "1px solid #1E1E2E",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#0D0D15",
        maxWidth: 900,
        margin: "0 auto",
        width: "100%",
        boxSizing: "border-box"
      }}>
        <button
          onClick={() => {
            const idx = sections.findIndex(s => s.id === active);
            if (idx > 0) setActive(sections[idx - 1].id);
          }}
          disabled={sections.findIndex(s => s.id === active) === 0}
          style={{
            background: "transparent",
            border: "1px solid #2A2A3E",
            color: sections.findIndex(s => s.id === active) === 0 ? "#333" : "#888",
            padding: "0.5rem 1rem",
            borderRadius: 6,
            cursor: sections.findIndex(s => s.id === active) === 0 ? "default" : "pointer",
            fontFamily: "monospace",
            fontSize: "0.8rem"
          }}
        >← Prev</button>

        <span style={{ fontSize: "0.7rem", fontFamily: "monospace", color: "#444" }}>
          {sections.findIndex(s => s.id === active) + 1} / {sections.length}
        </span>

        <button
          onClick={() => {
            const idx = sections.findIndex(s => s.id === active);
            if (idx < sections.length - 1) setActive(sections[idx + 1].id);
          }}
          disabled={sections.findIndex(s => s.id === active) === sections.length - 1}
          style={{
            background: current.color,
            border: "none",
            color: "#000",
            padding: "0.5rem 1rem",
            borderRadius: 6,
            cursor: sections.findIndex(s => s.id === active) === sections.length - 1 ? "default" : "pointer",
            fontFamily: "monospace",
            fontSize: "0.8rem",
            fontWeight: 700,
            opacity: sections.findIndex(s => s.id === active) === sections.length - 1 ? 0.3 : 1
          }}
        >Next →</button>
      </div>
    </div>
  );
}
