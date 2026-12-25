// PIP: a folded-paper character drawn in SVG. mood: wave | rest | pencil | party | search | surprised
const INK = '#292725', WINE = '#713B45', CLAY = '#C47B62';

export default function Pip({ mood = 'wave', size = 120 }) {
  const happy = mood === 'party';
  const shocked = mood === 'surprised';
  return (
    <svg className={`pip pip-${mood}`} width={size} height={size} viewBox="0 0 140 140" role="img" aria-label={`PIP the paper mascot, ${mood}`}>
      <g fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d={mood === 'rest' ? 'M55 108q-14 14-28 12M82 108q14 14 28 12' : 'M57 108l-3 18h-9M81 108l3 18h9'} />
        <path d="M38 34q30-5 48-2l18 19q3 30-1 57-33 5-64 1-4-37-1-75z" fill="#FFF6E4" />
        <path d="M86 32l1 18 17 1z" fill={CLAY} />
        <path d="M45 101q24 3 50 0" stroke={WINE} strokeDasharray="3 6" />
        <path className="arm" d={happy || mood === 'wave' ? 'M103 76q18-6 19-28' : mood === 'surprised' ? 'M103 78q16-2 16-18' : 'M103 78q14 5 14 16'} />
        <path d={happy ? 'M37 76q-18-6-19-28' : shocked ? 'M37 78q-16-2-16-18' : 'M37 78q-14 6-13 18'} />
        {happy ? <path d="M50 68q6-8 12 0M76 68q6-8 12 0" /> : (
          <g className="eyes" fill={INK}><circle cx="56" cy="66" r={shocked ? 5 : 3.5} /><circle cx="82" cy="66" r={shocked ? 5 : 3.5} /></g>
        )}
        {shocked ? <ellipse cx="69" cy="85" rx="5" ry="7" fill={WINE} /> : <path d="M60 80q9 10 18 0" />}
        <path d="M45 78h6M87 78h6" stroke={CLAY} strokeWidth="5" />
        {mood === 'pencil' && <path d="M109 101l18-38 7 3-18 38-8 7z" fill={CLAY} />}
        {mood === 'search' && <><circle cx="121" cy="103" r="12" fill="#ffffff88" stroke={WINE} strokeWidth="4" /><path d="M129 112l8 10" stroke={WINE} strokeWidth="5" /></>}
        {mood === 'rest' && <path d="M5 126q14-8 28 0 14-8 28 0v-17q-14-8-28 0-14-8-28 0zM33 109v17" fill="#FFFEFA" stroke={WINE} />}
        {happy && <path d="M20 26l6 8M70 10v11M118 24l-7 9M10 62h8M124 70h9" stroke={CLAY} strokeWidth="4" />}
      </g>
    </svg>
  );
}
