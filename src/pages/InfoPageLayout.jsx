import { LOGO_URL } from "../constants";

const BRAND_GREEN = "#7FD832";

export default function InfoPageLayout({ onBack, badge, title, subtitle, children }) {
  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden" style={{ background: "#020c18" }}>

      {/* Blobs */}
      <div className="absolute pointer-events-none" style={{ top:"0", left:"0", width:"55vw", height:"100vh", background:"radial-gradient(ellipse at 30% 50%, #0a1f3d 0%, #050e1f 50%, transparent 80%)", zIndex:0 }} />
      <div className="absolute pointer-events-none" style={{ top:"-10%", right:"-5%", width:"60vw", height:"80vh", background:"radial-gradient(ellipse at 60% 40%, rgba(20,180,160,0.35) 0%, rgba(10,100,120,0.20) 35%, transparent 65%)", filter:"blur(40px)", zIndex:0 }} />
      <div className="absolute pointer-events-none" style={{ bottom:"-10%", right:"5%", width:"50vw", height:"60vh", background:"radial-gradient(ellipse at 70% 70%, rgba(120,180,60,0.25) 0%, rgba(60,120,40,0.12) 40%, transparent 70%)", filter:"blur(50px)", zIndex:0 }} />

      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage:"linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px)", backgroundSize:"50px 50px", zIndex:1 }} />

      {/* Navbar */}
      <nav className="relative flex items-center justify-between px-10 py-4 border-b border-[rgba(0,212,255,0.08)] bg-[rgba(2,11,24,0.40)] backdrop-blur-[14px]" style={{ zIndex:10 }}>
        <div className="flex items-center gap-3">
          <img src={LOGO_URL} alt="Socilis logo" className="h-20 w-auto" style={{ filter:"drop-shadow(0 0 16px rgba(127,216,50,0.45))" }} />
          <div>
            <div className="font-display font-black tracking-[0.18em]" style={{ fontSize:"clamp(1.1rem,2.2vw,1.4rem)", lineHeight:1 }}>
              <span className="text-white">SOC</span><span style={{ color: BRAND_GREEN }}>ILIS</span>
            </div>
            <div style={{ fontSize:"0.58rem", marginTop:"3px", letterSpacing:"0.15em", color:"#7aa3c0", fontFamily:"'JetBrains Mono',monospace" }}>
              SECURE CHATBOT · BY MOBILIS
            </div>
          </div>
        </div>

        <button
          onClick={onBack}
          style={{
            display:"flex", alignItems:"center", gap:"8px", padding:"8px 22px",
            background:`rgba(127,216,50,0.08)`, border:`1.5px solid ${BRAND_GREEN}`,
            borderRadius:"999px", color: BRAND_GREEN,
            fontSize:"0.78rem", letterSpacing:"0.2em",
            fontFamily:"'JetBrains Mono',monospace", fontWeight:"700", cursor:"pointer",
            boxShadow:`0 0 16px rgba(127,216,50,0.22)`, transition:"all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background=`rgba(127,216,50,0.18)`; e.currentTarget.style.boxShadow=`0 0 28px rgba(127,216,50,0.40)`; }}
          onMouseLeave={e => { e.currentTarget.style.background=`rgba(127,216,50,0.08)`; e.currentTarget.style.boxShadow=`0 0 16px rgba(127,216,50,0.22)`; }}
        >
          ← BACK
        </button>
      </nav>

      {/* Content */}
      <div className="relative flex-1 flex justify-center px-8 py-12" style={{ zIndex:5 }}>
        <div style={{ maxWidth:"780px", width:"100%" }}>

          {/* Badge */}
          <div style={{
            display:"inline-flex", alignItems:"center", gap:"8px",
            padding:"4px 14px", marginBottom:"1.4rem",
            border:`1px solid rgba(127,216,50,0.35)`, borderRadius:"999px",
            color: BRAND_GREEN, fontSize:"0.65rem", letterSpacing:"0.2em",
            fontFamily:"'JetBrains Mono',monospace", fontWeight:"700",
            background:"rgba(127,216,50,0.06)",
          }}>
            <span style={{ width:"6px", height:"6px", borderRadius:"50%", background: BRAND_GREEN, boxShadow:`0 0 6px ${BRAND_GREEN}`, display:"inline-block" }} />
            {badge}
          </div>

          {/* Title */}
          <h1 className="font-display font-black tracking-[0.05em] leading-tight mb-2"
            style={{ fontSize:"clamp(2rem,4.5vw,3.2rem)", color:"#fff" }}>
            {title}
          </h1>

          {/* Subtitle */}
          <p style={{ fontSize:"0.85rem", letterSpacing:"0.14em", color:"#7aa3c0", textTransform:"uppercase", fontFamily:"'JetBrains Mono',monospace", marginBottom:"2.5rem", fontWeight:300 }}>
            {subtitle}
          </p>

          {/* Divider */}
          <div style={{ height:"1px", background:`linear-gradient(90deg, ${BRAND_GREEN}60, transparent)`, marginBottom:"2.5rem" }} />

          {/* Body */}
          {children}
        </div>
      </div>
    </div>
  );
}
