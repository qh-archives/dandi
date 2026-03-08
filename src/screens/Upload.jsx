import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Composed flower illustrations from Figma ─────────────────────
// Sad flower (node 129:3578)
// imgVector87=sad-body, 74=sad-p1, 75=sad-p2, 88=sad-p3-real, 76=sad-p4, 77=sad-p5, 78=sad-p6, 79=sad-p7, 80=sad-c1, 81=sad-c2
function SadFlower({ size = 82 }) {
  const s = size / 82;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <img src="/sad-body.svg" alt="" style={{ position:'absolute', left: 3.56*s, top: 9.07*s, width: 88.596*s, height: 68.487*s }} />
      <div style={{ position:'absolute', left: 14.25*s, top: 25.58*s, width: 53.656*s, height: 56.577*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/sad-p1.svg" alt="" style={{ transform:'rotate(-50.44deg)', width: 50.036*s, height: 28.264*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 51.49*s, top: 22.67*s, width: 45.551*s, height: 53.784*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/sad-p2.svg" alt="" style={{ transform:'rotate(58.42deg)', width: 48.649*s, height: 23.562*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 43.15*s, top: 29.14*s, width: 23.98*s, height: 49.036*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/sad-p3-real.svg" alt="" style={{ transform:'rotate(89.02deg)', width: 48.649*s, height: 23.155*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 56.67*s, top: 12.95*s, width: 40.589*s, height: 45.482*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/sad-p4.svg" alt="" style={{ transform:'rotate(59.02deg)', width: 38.506*s, height: 24.224*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 0.14*s, top: 8.09*s, width: 49.203*s, height: 49.23*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/sad-p5.svg" alt="" style={{ transform:'rotate(-45.08deg)', width: 41.375*s, height: 28.228*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 17.49*s, top: 4.86*s, width: 37.62*s, height: 24.681*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/sad-p6.svg" alt="" style={{ transform:'rotate(-16.5deg)', width: 34.652*s, height: 15.478*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 49.22*s, top: 2.02*s, width: 28.174*s, height: 28.348*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/sad-p7.svg" alt="" style={{ transform:'rotate(46.28deg)', width: 22.749*s, height: 17.229*s, position:'absolute' }} />
      </div>
      <img src="/sad-c1.svg" alt="" style={{ position:'absolute', left: 41.14*s, top: 21.87*s, width: 26.605*s, height: 19.925*s }} />
      <img src="/sad-c2.svg" alt="" style={{ position:'absolute', left: 45.43*s, top: 25.49*s, width: 18.836*s, height: 13.187*s }} />
    </div>
  );
}

// Okay flower (node 129:3591)
// imgVector89=okay-body-real, 82=okay-p1, 83=okay-p2, 90=okay-p3, 84=okay-p4, 85=okay-p5, 86=okay-p6, 91=okay-p7, 92=okay-p8, 93=okay-c1
function OkayFlower({ size = 82 }) {
  const s = size / 82;
  return (
    <div style={{ position: 'relative', width: size * 1.2, height: size }}>
      <img src="/okay-body-real.svg" alt="" style={{ position:'absolute', left: 2.11*s, top: 6.5*s, width: 98.96*s, height: 72.473*s }} />
      <div style={{ position:'absolute', left: 3.57*s, top: 27.3*s, width: 57.646*s, height: 48.42*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/okay-p1.svg" alt="" style={{ transform:'rotate(-27.63deg)', width: 50.218*s, height: 28.367*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 51.35*s, top: 27.3*s, width: 54.14*s, height: 44.63*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/okay-p2.svg" alt="" style={{ transform:'rotate(29.51deg)', width: 48.826*s, height: 23.647*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 40.3*s, top: 28.6*s, width: 28.694*s, height: 51.06*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/okay-p3.svg" alt="" style={{ transform:'rotate(83.91deg)', width: 48.826*s, height: 23.647*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 59.15*s, top: 12.67*s, width: 45.644*s, height: 40.668*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/okay-p4.svg" alt="" style={{ transform:'rotate(30.79deg)', width: 38.646*s, height: 24.312*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: -0.97*s, top: 12.02*s, width: 46.6*s, height: 36.602*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/okay-p5.svg" alt="" style={{ transform:'rotate(-24.6deg)', width: 41.526*s, height: 21.243*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 17.55*s, top: 4.87*s, width: 37.757*s, height: 24.77*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/okay-p6.svg" alt="" style={{ transform:'rotate(-16.5deg)', width: 34.778*s, height: 15.534*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 53.95*s, top: 0.65*s, width: 39.531*s, height: 28.984*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/okay-p7.svg" alt="" style={{ transform:'rotate(18.04deg)', width: 35.402*s, height: 18.955*s, position:'absolute' }} />
      </div>
      <img src="/okay-p8.svg" alt="" style={{ position:'absolute', left: 41.29*s, top: 21.95*s, width: 26.702*s, height: 19.997*s }} />
      <img src="/okay-c1.svg" alt="" style={{ position:'absolute', left: 45.6*s, top: 25.58*s, width: 18.905*s, height: 13.234*s }} />
    </div>
  );
}

// Happy flower (node 129:3604) — rotated 180deg in Figma
// imgVector94=happy-body-real, 95=happy-p1-real, 96=happy-p2-real, 97=happy-p3-real, 98=happy-p4-real,
// 99=happy-p5-real, 100=happy-p6-real, 101=happy-p7-real, 102=happy-c1-real, 103=happy-c2-real
function HappyFlower({ size = 82 }) {
  const s = size / 82;
  return (
    <div style={{ position: 'relative', width: size, height: size, transform: 'rotate(180deg)' }}>
      <img src="/happy-body-real.svg" alt="" style={{ position:'absolute', left: 3.56*s, top: 9.07*s, width: 88.596*s, height: 68.487*s }} />
      <div style={{ position:'absolute', left: 14.25*s, top: 25.58*s, width: 53.656*s, height: 56.577*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/happy-p1-real.svg" alt="" style={{ transform:'rotate(-50.44deg)', width: 50.036*s, height: 28.264*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 51.49*s, top: 22.67*s, width: 45.551*s, height: 53.784*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/happy-p2-real.svg" alt="" style={{ transform:'rotate(58.42deg)', width: 48.649*s, height: 23.562*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 43.15*s, top: 29.14*s, width: 23.98*s, height: 49.036*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/happy-p3-real.svg" alt="" style={{ transform:'rotate(89.02deg)', width: 48.649*s, height: 23.155*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 56.67*s, top: 12.95*s, width: 40.589*s, height: 45.482*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/happy-p4-real.svg" alt="" style={{ transform:'rotate(59.02deg)', width: 38.506*s, height: 24.224*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 0.14*s, top: 8.09*s, width: 49.203*s, height: 49.23*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/happy-p5-real.svg" alt="" style={{ transform:'rotate(-45.08deg)', width: 41.375*s, height: 28.228*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 17.49*s, top: 4.86*s, width: 37.62*s, height: 24.681*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/happy-p6-real.svg" alt="" style={{ transform:'rotate(-16.5deg)', width: 34.652*s, height: 15.478*s, position:'absolute' }} />
      </div>
      <div style={{ position:'absolute', left: 49.22*s, top: 2.02*s, width: 28.174*s, height: 28.348*s, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <img src="/happy-p7-real.svg" alt="" style={{ transform:'rotate(46.28deg)', width: 22.749*s, height: 17.229*s, position:'absolute' }} />
      </div>
      <img src="/happy-c1-real.svg" alt="" style={{ position:'absolute', left: 41.14*s, top: 21.87*s, width: 26.605*s, height: 19.925*s }} />
      <img src="/happy-c2-real.svg" alt="" style={{ position:'absolute', left: 45.43*s, top: 25.49*s, width: 18.836*s, height: 13.187*s }} />
    </div>
  );
}

const TODAY = new Date(2026, 2, 8); // March 8 2026

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Bar chart SVGs from Figma — small colored health-metric indicators
const BARS = ['/bar1.svg', '/bar2.svg', '/bar3.svg', '/bar4.svg', '/bar5.svg', '/bar6.svg'];

// Per-day config: { color of number, bar index (null = future/no bar), special }
// Positive offset from the 1st of the month shown
const DAY_CONFIG = {
  1:  { color: '#345900', bar: 1 },
  2:  { color: '#345900', bar: 5 },
  3:  { color: '#345900', bar: 4 },
  4:  { color: '#f3a632', bar: 0 },
  5:  { color: '#345900', bar: 1 },
  6:  { color: '#ee583f', bar: 2 },
  7:  { color: '#ee583f', bar: 1 },
  8:  { color: '#ee583f', bar: 1 },
  9:  { color: '#ee583f', bar: 3 },
};

function getDayColor(dayNum, isToday, isFuture) {
  if (isFuture) return '#1e1e1e';
  const cfg = DAY_CONFIG[dayNum];
  return cfg ? cfg.color : '#1e1e1e';
}

// 2-week calendar — returns array of 14 Date objects starting from weekOffset*14 days from block start
function getTwoWeekBlock(blockIndex) {
  // Always start from March 1 + blockIndex*14
  const start = new Date(2026, 2, 1 + blockIndex * 14);
  return Array.from({ length: 14 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

// Month name + year label for a block
function blockLabel(blockIndex) {
  const d = new Date(2026, 2, 1 + blockIndex * 14);
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

// ── Flower SVG for feelings (legacy, kept for reference) ──────────
function FlowerIcon({ color, centerColor, size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="36" cy="36"
          rx="10" ry="18"
          fill={color}
          opacity="0.85"
          transform={`rotate(${angle} 36 36) translate(0 -14)`}
          style={{ transformOrigin: '36px 36px' }}
        />
      ))}
      <circle cx="36" cy="36" r="10" fill={centerColor} />
    </svg>
  );
}

const FEELINGS = [
  { label: 'Sad',   Flower: SadFlower },
  { label: 'Okay',  Flower: OkayFlower },
  { label: 'Happy', Flower: HappyFlower },
];

const SECTIONS = ['Pain', 'Sex Life', 'PMS', 'Cravings', 'Social Life', 'Skin Condition'];

function CollapsibleSection({ title }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="tracker-section">
      <button className="tracker-section-header" onClick={() => setOpen(o => !o)}>
        <span className="tracker-section-title">{title}</span>
        {/* Right (→) when collapsed, Down (↓) when open */}
        <motion.span
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.25 }}
          style={{ display: 'flex' }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7.5 5l5 5-5 5" stroke="#1e1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="tracker-section-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ padding: '8px 0 4px', fontSize: 13, color: '#555', fontFamily: 'Instrument Sans, sans-serif' }}>
              Tap to log your {title.toLowerCase()} for today.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Calendar ─────────────────────────────────────────────────────
function Calendar({ selectedDay, onSelectDay }) {
  const [blockIndex, setBlockIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const startXRef = useRef(null);

  function goNext() { setDirection(1); setBlockIndex(i => i + 1); }
  function goPrev() { if (blockIndex > 0) { setDirection(-1); setBlockIndex(i => i - 1); } }

  function onTouchStart(e) { startXRef.current = e.touches[0].clientX; }
  function onTouchEnd(e) {
    if (startXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - startXRef.current;
    if (dx < -40) goNext();
    else if (dx > 40) goPrev();
    startXRef.current = null;
  }

  const days = getTwoWeekBlock(blockIndex);
  const week1 = days.slice(0, 7);
  const week2 = days.slice(7, 14);

  return (
    <div className="tracker-cal-wrap" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {/* Day headers — fixed */}
      <div className="tracker-cal-header">
        {DAYS.map(d => (
          <div key={d} className="tracker-cal-hcell">{d}</div>
        ))}
      </div>

      {/* 2 week rows — animate on change */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={blockIndex}
          custom={direction}
          initial={{ x: direction * 320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -direction * 320, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          {[week1, week2].map((week, wi) => (
            <div key={wi} className="tracker-cal-row">
              {week.map((date) => {
                const dayNum = date.getDate();
                const isToday = date.toDateString() === TODAY.toDateString();
                const isFuture = date > TODAY;
                const cfg = DAY_CONFIG[dayNum];
                const numColor = getDayColor(dayNum, isToday, isFuture);
                const isSelected = selectedDay === dayNum && blockIndex === 0;

                return (
                  <button
                    key={dayNum}
                    className={`tracker-cal-cell ${isToday ? 'tracker-cal-cell--today' : ''} ${isSelected ? 'tracker-cal-cell--selected' : ''}`}
                    onClick={() => onSelectDay(dayNum)}
                  >
                    <span className="tracker-cal-num" style={{ color: numColor }}>{dayNum}</span>
                    {cfg?.bar !== undefined && !isFuture && (
                      <img src={BARS[cfg.bar]} alt="" className="tracker-cal-bar" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Swipe hint dots */}
      <div className="tracker-cal-dots">
        {[0, 1, 2].map(i => (
          <div key={i} className={`tracker-cal-dot ${i === blockIndex ? 'tracker-cal-dot--active' : ''}`} />
        ))}
      </div>
    </div>
  );
}

const NAV_ITEMS = [
  { id: 'home',      icon: '/nav-home.svg',      iconSize: { w: 28, h: 28 } },
  { id: 'insights',  icon: '/nav-insights.svg',  iconSize: { w: 21, h: 21 } },
  { id: 'upload',    icon: '/nav-upload.svg',    iconSize: { w: 49, h: 39 } },
  { id: 'community', icon: '/nav-community.svg', iconSize: { w: 49, h: 39 } },
  { id: 'profile',   icon: '/nav-profile.svg',   iconSize: { w: 49, h: 39 } },
];

function NavBar({ activeTab, onTabChange }) {
  return (
    <div className="dash-nav-wrap">
      <div className="dash-nav-pill">
        {NAV_ITEMS.map(({ id, icon, iconSize }) => (
          <button key={id} className="dash-nav-btn" onClick={() => onTabChange(id)}>
            <img src={activeTab === id ? '/nav-active.svg' : '/nav-inactive.svg'} alt="" className="dash-nav-btn-bg" />
            <img src={icon} alt={id} className="dash-nav-icon" style={{ width: iconSize.w, height: iconSize.h }} />
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Main screen ───────────────────────────────────────────────────
export default function Upload({ activeTab, onTabChange }) {
  const [selectedDay, setSelectedDay] = useState(TODAY.getDate());
  const [selectedFeeling, setSelectedFeeling] = useState(null);

  return (
    <div className="tracker-screen">
      <div className="tracker-bg" />

      <div className="tracker-scroll">
        <div className="tracker-content">

          {/* Title */}
          <h1 className="tracker-title">March Tracker</h1>

          {/* Swipeable Calendar */}
          <Calendar selectedDay={selectedDay} onSelectDay={setSelectedDay} />

          {/* Sections */}
          <div className="tracker-sections">

            {/* Feelings — expanded */}
            <div className="tracker-section tracker-section--open">
              <div className="tracker-section-header">
                <span className="tracker-section-title">Feelings</span>
                {/* Always shows right-arrow → (navigate to detail) */}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke="#1e1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="tracker-feelings">
                {FEELINGS.map(({ label, Flower }) => (
                  <button
                    key={label}
                    className={`tracker-feeling-btn ${selectedFeeling === label ? 'tracker-feeling-btn--active' : ''}`}
                    onClick={() => setSelectedFeeling(label)}
                  >
                    <Flower size={80} />
                    <span className="tracker-feeling-label">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Collapsible sections */}
            {SECTIONS.map(s => <CollapsibleSection key={s} title={s} />)}

          </div>
        </div>
      </div>

      <NavBar activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
