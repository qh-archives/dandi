import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'home',      icon: '/nav-home.svg',      w: 28, h: 28 },
  { id: 'insights',  icon: '/nav-insights.svg',  w: 21, h: 21 },
  { id: 'upload',    icon: '/nav-upload.svg',    w: 49, h: 39 },
  { id: 'community', icon: '/nav-community.svg', w: 49, h: 39 },
  { id: 'profile',   icon: '/nav-profile.svg',   w: 49, h: 39 },
];

function NavBar({ activeTab, onTabChange }) {
  return (
    <div className="dash-nav-wrap">
      <div className="dash-nav-pill">
        {NAV_ITEMS.map(({ id, icon, w, h }) => (
          <button key={id} className="dash-nav-btn" onClick={() => onTabChange(id)}>
            <img src={activeTab === id ? '/nav-active.svg' : '/nav-inactive.svg'} alt="" className="dash-nav-btn-bg" />
            <img src={icon} alt={id} className="dash-nav-icon" style={{ width: w, height: h }} />
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Toggle component ──────────────────────────────────────────────
function Toggle({ on = true }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
      <div style={{
        width:32, height:16, borderRadius:999, background: on ? '#24a148' : '#ccc',
        position:'relative', flexShrink:0, transition:'background 0.2s',
      }}>
        <div style={{
          position:'absolute', top:2, left: on ? 18 : 2, width:12, height:12,
          borderRadius:999, background:'white', transition:'left 0.2s',
        }} />
      </div>
      <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:14, color:'#161616' }}>On</span>
    </div>
  );
}

// ── Sleep slider (draggable) ──────────────────────────────────────
function SleepSlider() {
  const [pct, setPct] = useState(35);
  const trackRef = useRef(null);

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const updateFromEvent = useCallback((clientX) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPct(clamp(raw, 0, 100));
  }, []);

  const onMouseDown = (e) => {
    e.preventDefault();
    updateFromEvent(e.clientX);
    const onMove = (ev) => updateFromEvent(ev.clientX);
    const onUp   = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const onTouchStart = (e) => {
    updateFromEvent(e.touches[0].clientX);
    const onMove = (ev) => updateFromEvent(ev.touches[0].clientX);
    const onEnd  = () => { window.removeEventListener('touchmove', onMove); window.removeEventListener('touchend', onEnd); };
    window.addEventListener('touchmove', onMove);
    window.addEventListener('touchend', onEnd);
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
      <div
        ref={trackRef}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        style={{ position:'relative', height:28, display:'flex', alignItems:'center', cursor:'pointer' }}
      >
        {/* track bg */}
        <div style={{ position:'absolute', left:0, right:0, height:8, borderRadius:17, background:'#f3e7d7' }} />
        {/* fill */}
        <div style={{ position:'absolute', left:0, width:`${pct}%`, height:8, borderRadius:17, background:'rgba(238,88,63,0.6)' }} />
        {/* heart thumb */}
        <div style={{
          position:'absolute', left:`calc(${pct}% - 14px)`,
          width:28, height:28, display:'flex', alignItems:'center', justifyContent:'center',
          filter:'drop-shadow(0 2px 4px rgba(0,0,0,0.25))',
          userSelect:'none', touchAction:'none',
        }}>
          <svg width="26" height="24" viewBox="0 0 26 24" fill="none">
            <path d="M13 21.5S2 14.2 2 7.8C2 4.6 4.7 2 8 2c1.5 0 2.9.6 4 1.5.3.3.7.5 1 .5s.7-.2 1-.5C15.1 2.6 16.5 2 18 2c3.3 0 6 2.6 6 5.8 0 6.4-11 13.7-11 13.7z" fill="#ee583f"/>
          </svg>
        </div>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', fontFamily:"'Instrument Sans',sans-serif", fontSize:14, color:'#494949' }}>
        {['3h','6h','9h','12h'].map(t => <span key={t} style={{ width:28, textAlign:'center' }}>{t}</span>)}
      </div>
    </div>
  );
}

// ── Provider Report bottom sheet ──────────────────────────────────
const DATE_RANGES = ['Last 7 days', 'Last 30 days', 'Last 3 months', 'All Time'];
const REPORT_ITEMS = ['Sensor Readings', 'Daily Check-Ins', 'Pattern Discoveries', 'Cycle Data', 'Supplement Log'];

function ProviderReportSheet({ onClose }) {
  const [dateRange, setDateRange] = useState('Last 30 days');
  const [toggles, setToggles] = useState(REPORT_ITEMS.reduce((a, k) => ({ ...a, [k]: true }), {}));

  return (
    <>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.3)', zIndex:40 }}
      />
      {/* Sheet */}
      <motion.div
        key="sheet"
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position:'absolute', bottom:0, left:0, right:0, zIndex:50,
          background:'#f1f6ea', borderRadius:'24px 24px 0 0',
          padding:'40px 20px 36px', display:'flex', flexDirection:'column', gap:22,
        }}
      >
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          <h2 style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:700, fontSize:24, margin:0 }}>
            Provider Report
          </h2>
          <p style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:16, color:'#494949', margin:0 }}>
            A clean summary to share with your doctor or specialist.
          </p>

          {/* Date range */}
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:500, fontSize:13, color:'#494949', textTransform:'uppercase', letterSpacing:'0.04em' }}>
              Date Range
            </span>
            <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
              {DATE_RANGES.map(d => (
                <button key={d} onClick={() => setDateRange(d)} style={{
                  fontFamily:"'Instrument Sans',sans-serif", fontWeight:500, fontSize:12,
                  padding:'6px 12px', borderRadius:999, border:'none', cursor:'pointer',
                  background: dateRange === d ? '#f3a632' : 'rgba(243,166,50,0.3)',
                  transition:'background 0.2s',
                }}>{d}</button>
              ))}
            </div>
          </div>

          {/* Include in report */}
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:500, fontSize:13, color:'#494949', textTransform:'uppercase', letterSpacing:'0.04em' }}>
              Include in Report
            </span>
            <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
              {REPORT_ITEMS.map(item => (
                <div key={item} style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:500, fontSize:16 }}>{item}</span>
                  <button onClick={() => setToggles(t => ({ ...t, [item]: !t[item] }))}
                    style={{ background:'none', border:'none', padding:0, cursor:'pointer' }}>
                    <Toggle on={toggles[item]} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Download */}
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          <button style={{
            fontFamily:"'Instrument Sans',sans-serif", fontWeight:700, fontSize:16,
            background:'#f7b3cc', border:'none', borderRadius:95, padding:'12px',
            width:'100%', cursor:'pointer',
          }}>
            Download PDF
          </button>
          <p style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:14, color:'#494949', textAlign:'center', margin:0 }}>
            Manually share only – never auto-sent to anyone.
          </p>
        </div>
      </motion.div>
    </>
  );
}

// ── Main Profile screen ───────────────────────────────────────────
const SYNC_APPS = ['Apple Health', 'Clue', 'Flo', 'Natural Cycles'];

export default function Profile({ activeTab: navTab, onTabChange }) {
  const [showReport, setShowReport] = useState(false);

  return (
    <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', overflow:'hidden',
      background:"url('/bg.png') center/cover no-repeat" }}>

      {/* Large background flower */}
      <div style={{ position:'absolute', left:'25%', top:195, width:531, height:814, mixBlendMode:'color-dodge', pointerEvents:'none', zIndex:0 }}>
        <img src="/prof-bg-flower.svg" alt="" style={{ width:'100%', height:'100%' }} />
      </div>

      {/* Scrollable content */}
      <div style={{ flex:1, overflowY:'auto', overflowX:'hidden', paddingBottom:120, scrollbarWidth:'none', zIndex:1 }}>

        {/* Avatar */}
        <div style={{ display:'flex', justifyContent:'center', paddingTop:60 }}>
          <div style={{ position:'relative', width:100, height:100 }}>
            <img src="/prof-av-frame.svg" alt="" style={{ position:'absolute', inset:0, width:'100%', height:'100%' }} />
            <div style={{ position:'absolute', inset:'14%', borderRadius:57, overflow:'hidden', border:'2px solid #dee5ff' }}>
              <img src="/c-av1.png" alt="Queenie" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
            </div>
          </div>
        </div>

        {/* Name */}
        <div style={{ display:'flex', justifyContent:'center', alignItems:'center', gap:8, marginTop:4, marginBottom:24 }}>
          <span style={{ fontFamily:"'Donegal One',serif", fontSize:36, letterSpacing:'-0.08em', color:'#000' }}>Queenie</span>
          <img src="/prof-edit.svg" alt="edit" width={20} height={20} style={{ opacity:0.7 }} />
        </div>

        {/* Sections */}
        <div style={{ padding:'0 20px', display:'flex', flexDirection:'column', gap:32 }}>

          {/* My Device */}
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <h2 style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:700, fontSize:18, margin:0 }}>My Device</h2>
            <div style={{ background:'rgba(255,255,255,0.7)', borderRadius:8, padding:'12px 16px 12px 12px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <div style={{ display:'flex', gap:12, alignItems:'center' }}>
                <div style={{ width:48, height:48, borderRadius:8, overflow:'hidden', position:'relative', flexShrink:0 }}>
                  <img src="/prof-ring.png" alt="Dandi" style={{ position:'absolute', width:'137.5%', height:'133.33%', top:'-22%', left:'-25%', objectFit:'cover' }} />
                </div>
                <div style={{ display:'flex', flexDirection:'column', gap:2 }}>
                  <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:600, fontSize:14 }}>Dandi</span>
                  <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:14, color:'rgba(52,89,0,0.5)', letterSpacing:'0.01em' }}>Connected</span>
                </div>
              </div>
              <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                <img src="/prof-battery.svg" alt="" width={24} height={24} style={{ transform:'rotate(180deg) scaleY(-1)' }} />
                <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:14, color:'#161616', letterSpacing:'0.01em' }}>30%</span>
              </div>
            </div>
          </div>

          {/* Health Metrics */}
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            <h2 style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:700, fontSize:18, margin:0 }}>Health Metrics</h2>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {/* Weight */}
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:16, color:'#494949' }}>Weight</span>
                <div style={{ display:'flex', gap:24, alignItems:'center' }}>
                  <div style={{ background:'#f3e7d7', border:'1px solid #c5b661', borderRadius:48, padding:'8px 12px', minWidth:58, textAlign:'center' }}>
                    <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:500, fontSize:16 }}>120</span>
                  </div>
                  <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:14, color:'#494949' }}>lbs</span>
                </div>
              </div>
              {/* Height */}
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:16, color:'#494949' }}>Height</span>
                <div style={{ display:'flex', gap:14, alignItems:'center' }}>
                  <div style={{ background:'#f3e7d7', border:'1px solid #c5b661', borderRadius:48, padding:'8px 12px', minWidth:58, textAlign:'center' }}>
                    <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:500, fontSize:16 }}>5' 6"</span>
                  </div>
                  <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:14, color:'#494949' }}>ft/in</span>
                </div>
              </div>
              {/* Average Sleep */}
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:16, color:'#494949' }}>Average Sleep</span>
                <SleepSlider />
              </div>
            </div>
          </div>

          {/* Medicine Allergies */}
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            <h2 style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:700, fontSize:18, margin:0, color:'#000' }}>Medicine Allergies</h2>
            <p style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:16, color:'#494949', margin:0 }}>
              Used to flag conflicts before any supplement is adminsiterd.
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, background:'rgba(238,88,63,0.2)', border:'1px solid #ee583f', borderRadius:999, padding:'6px 12px' }}>
                  <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:500, fontSize:12, color:'#ee583f' }}>Penicilin</span>
                  <img src="/prof-close.svg" alt="remove" width={16} height={16} />
                </div>
              </div>
              <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                <div style={{ background:'#f3e7d7', border:'1px solid #c5b661', borderRadius:64, padding:'8px 12px' }}>
                  <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:500, fontSize:12, color:'rgba(0,0,0,0.5)' }}>e.g. Sulfa, Aspirin, Latex...</span>
                </div>
                <div style={{ background:'white', borderRadius:37, padding:'8px 12px' }}>
                  <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:500, fontSize:12 }}>Add</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sync Period Tracker */}
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            <h2 style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:700, fontSize:18, margin:0 }}>Sync Period Tracker</h2>
            <p style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:16, color:'#494949', margin:0 }}>
              Sync cycle data from another app to enrich your patterns
            </p>
            {SYNC_APPS.map(app => (
              <div key={app} style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:500, fontSize:16 }}>{app}</span>
                <div style={{ background:'#f1f6ea', borderRadius:45, padding:'8px 12px' }}>
                  <span style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:500, fontSize:12 }}>Connect</span>
                </div>
              </div>
            ))}
          </div>

          {/* Provider Report */}
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            <h2 style={{ fontFamily:"'Instrument Sans',sans-serif", fontWeight:700, fontSize:18, margin:0 }}>Provider Report</h2>
            <p style={{ fontFamily:"'Instrument Sans',sans-serif", fontSize:16, color:'#494949', margin:0 }}>
              Sync cycle data from another app to enrich your patterns
            </p>
            <button onClick={() => setShowReport(true)} style={{
              fontFamily:"'Instrument Sans',sans-serif", fontWeight:700, fontSize:16,
              background:'#f7b3cc', border:'none', borderRadius:95, padding:'12px',
              width:'100%', cursor:'pointer',
            }}>
              Generate
            </button>
          </div>

          {/* Sign Out */}
          <button style={{
            fontFamily:"'Instrument Sans',sans-serif", fontWeight:700, fontSize:16,
            background:'#f3e7d7', border:'1px solid #000', borderRadius:95, padding:'12px',
            width:'100%', cursor:'pointer', marginBottom:8,
          }}>
            Sign Out
          </button>

        </div>
      </div>

      {/* Nav */}
      <NavBar activeTab={navTab} onTabChange={onTabChange} />

      {/* Provider Report bottom sheet */}
      <AnimatePresence>
        {showReport && (
          <ProviderReportSheet onClose={() => setShowReport(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
