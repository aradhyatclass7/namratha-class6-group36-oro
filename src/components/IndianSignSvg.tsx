import React from 'react';

interface IndianSignSvgProps {
  signId: string;
  className?: string;
}

const RED = '#D62828';
const BLUE = '#1652A8';
const INK = '#161D24';
const WHITE = '#FFFFFF';
const YELLOW = '#F5B400';

export const IndianSignSvg: React.FC<IndianSignSvgProps> = ({ signId, className = 'w-28 h-28' }) => {
  switch (signId) {
    case 'stop':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <polygon
            points="36,8 84,8 112,36 112,84 84,112 36,112 8,84 8,36"
            fill={RED}
            stroke={WHITE}
            strokeWidth="4"
          />
          <polygon
            points="38,14 82,14 106,38 106,82 82,106 38,106 14,82 14,38"
            fill="none"
            stroke={WHITE}
            strokeWidth="2.5"
          />
          <text
            x="60"
            y="69"
            textAnchor="middle"
            fill={WHITE}
            fontFamily="Bricolage Grotesque, sans-serif"
            fontWeight="800"
            fontSize="27"
            letterSpacing="1.5"
          >
            STOP
          </text>
        </svg>
      );

    case 'give-way':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path
            d="M14,22 L106,22 Q112,22 109,28 L64,104 Q60,110 56,104 L11,28 Q8,22 14,22 Z"
            fill={RED}
          />
          <path
            d="M27,32 L93,32 L60,89 Z"
            fill={WHITE}
          />
          <text
            x="60"
            y="50"
            textAnchor="middle"
            fill={INK}
            fontFamily="Bricolage Grotesque, sans-serif"
            fontWeight="800"
            fontSize="11.5"
          >
            GIVE
          </text>
          <text
            x="60"
            y="63"
            textAnchor="middle"
            fill={INK}
            fontFamily="Bricolage Grotesque, sans-serif"
            fontWeight="800"
            fontSize="11.5"
          >
            WAY
          </text>
        </svg>
      );

    case 'no-entry':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="52" fill={RED} />
          <circle cx="60" cy="60" r="41" fill={WHITE} />
          <path d="M60,88 L60,36" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <polygon points="60,26 46,44 74,44" fill={INK} />
          <line x1="29" y1="29" x2="91" y2="91" stroke={RED} strokeWidth="10" strokeLinecap="round" />
        </svg>
      );

    case 'no-horn':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="52" fill={RED} />
          <circle cx="60" cy="60" r="41" fill={WHITE} />
          {/* Horn icon */}
          <path
            d="M32,64 C32,57 38,53 45,55 L74,44 C78,42 82,46 82,53 L82,69 C82,76 78,79 74,77 L45,67 C38,69 32,68 32,64 Z"
            fill={INK}
          />
          <circle cx="85" cy="61" r="6" fill={INK} />
          <rect x="30" y="61" width="9" height="7" rx="3.5" fill={INK} />
          <line x1="29" y1="29" x2="91" y2="91" stroke={RED} strokeWidth="10" strokeLinecap="round" />
        </svg>
      );

    case 'speed-limit-40':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="52" fill={RED} />
          <circle cx="60" cy="60" r="40" fill={WHITE} />
          <text
            x="60"
            y="74"
            textAnchor="middle"
            fill={INK}
            fontFamily="Bricolage Grotesque, sans-serif"
            fontWeight="800"
            fontSize="44"
          >
            40
          </text>
        </svg>
      );

    case 'keep-left':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="52" fill={BLUE} stroke={WHITE} strokeWidth="3" />
          <line x1="80" y1="36" x2="43" y2="73" stroke={WHITE} strokeWidth="11" strokeLinecap="round" />
          <polygon points="34,82 37,56 60,79" fill={WHITE} />
        </svg>
      );

    case 'school-ahead':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path
            d="M55,14 Q60,6 65,14 L110,96 Q114,104 105,104 L15,104 Q6,104 10,96 Z"
            fill={RED}
          />
          <path d="M60,26 L98,94 L22,94 Z" fill={WHITE} />
          {/* Two running schoolchildren */}
          <circle cx="52" cy="54" r="4.5" fill={INK} />
          <path d="M52,59 L50,74 L43,86 M50,74 L58,86 M46,64 L57,62" stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <rect x="44" y="61" width="5" height="9" rx="1.5" fill={INK} />
          <circle cx="69" cy="58" r="4" fill={INK} />
          <path d="M69,62 L68,74 L63,86 M68,74 L75,86 M63,67 L74,65" stroke={INK} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'pedestrian-crossing':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path
            d="M55,14 Q60,6 65,14 L110,96 Q114,104 105,104 L15,104 Q6,104 10,96 Z"
            fill={RED}
          />
          <path d="M60,26 L98,94 L22,94 Z" fill={WHITE} />
          {/* Pedestrian */}
          <circle cx="59" cy="48" r="4.5" fill={INK} />
          <path d="M59,53 L57,69 L49,81 M57,69 L68,80 M52,59 L66,61" stroke={INK} strokeWidth="3.8" strokeLinecap="round" fill="none" />
          {/* Zebra stripes */}
          <rect x="33" y="85" width="9" height="4.5" fill={INK} />
          <rect x="47" y="85" width="9" height="4.5" fill={INK} />
          <rect x="61" y="85" width="9" height="4.5" fill={INK} />
          <rect x="75" y="85" width="9" height="4.5" fill={INK} />
        </svg>
      );

    case 'speed-breaker':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path
            d="M55,14 Q60,6 65,14 L110,96 Q114,104 105,104 L15,104 Q6,104 10,96 Z"
            fill={RED}
          />
          <path d="M60,26 L98,94 L22,94 Z" fill={WHITE} />
          <path d="M30,84 L89,84 L89,78 C78,78 72,62 60,62 C48,62 42,78 30,78 Z" fill={INK} />
        </svg>
      );

    case 'right-curve':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path
            d="M55,14 Q60,6 65,14 L110,96 Q114,104 105,104 L15,104 Q6,104 10,96 Z"
            fill={RED}
          />
          <path d="M60,26 L98,94 L22,94 Z" fill={WHITE} />
          <path
            d="M49,87 L49,62 Q49,54 57,54 L68,54"
            fill="none"
            stroke={INK}
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <polygon points="80,54 64,42 64,66" fill={INK} />
        </svg>
      );

    case 'railway-crossing':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path
            d="M55,14 Q60,6 65,14 L110,96 Q114,104 105,104 L15,104 Q6,104 10,96 Z"
            fill={RED}
          />
          <path d="M60,26 L98,94 L22,94 Z" fill={WHITE} />
          {/* Steam engine silhouette */}
          <rect x="40" y="69" width="38" height="12" rx="2" fill={INK} />
          <rect x="44" y="59" width="12" height="11" fill={INK} />
          <rect x="65" y="56" width="6" height="13" fill={INK} />
          <circle cx="47" cy="84" r="4" fill={INK} />
          <circle cx="59" cy="84" r="4" fill={INK} />
          <circle cx="71" cy="84" r="4" fill={INK} />
          <path d="M68,52 C70,47 76,47 80,49" stroke={INK} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'men-at-work':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <path
            d="M55,14 Q60,6 65,14 L110,96 Q114,104 105,104 L15,104 Q6,104 10,96 Z"
            fill={RED}
          />
          <path d="M60,26 L98,94 L22,94 Z" fill={WHITE} />
          {/* Worker digging */}
          <circle cx="56" cy="52" r="4.5" fill={INK} />
          <path d="M56,57 L52,72 L45,86 M52,72 L60,86 M55,61 L69,69" stroke={INK} strokeWidth="3.8" strokeLinecap="round" fill="none" />
          <line x1="59" y1="67" x2="77" y2="83" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M67,86 C71,76 79,76 84,86 Z" fill={INK} />
        </svg>
      );

    case 'hospital':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="16" y="10" width="88" height="100" rx="8" fill={BLUE} />
          <rect x="26" y="20" width="68" height="68" rx="4" fill={WHITE} />
          {/* Red cross */}
          <rect x="55" y="28" width="10" height="24" fill={RED} />
          <rect x="48" y="35" width="24" height="10" fill={RED} />
          {/* Bed */}
          <rect x="34" y="68" width="52" height="5" fill={INK} />
          <rect x="34" y="60" width="5" height="21" fill={INK} />
          <rect x="81" y="68" width="5" height="13" fill={INK} />
          <rect x="41" y="62" width="13" height="6" rx="2" fill={INK} />
          <text x="60" y="103" textAnchor="middle" fill={WHITE} fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="11">
            HOSPITAL
          </text>
        </svg>
      );

    case 'petrol-pump':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="16" y="10" width="88" height="100" rx="8" fill={BLUE} />
          <rect x="26" y="20" width="68" height="68" rx="4" fill={WHITE} />
          {/* Fuel dispenser */}
          <rect x="43" y="34" width="28" height="44" rx="3" fill={INK} />
          <rect x="48" y="40" width="18" height="11" rx="1.5" fill={WHITE} />
          <rect x="39" y="75" width="36" height="5" fill={INK} />
          <path d="M71,44 L78,44 L78,66 Q78,70 74,70 L71,70" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <text x="60" y="103" textAnchor="middle" fill={WHITE} fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="10.5">
            FUEL
          </text>
        </svg>
      );

    case 'parking':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="16" y="10" width="88" height="100" rx="8" fill={BLUE} />
          <rect x="24" y="18" width="72" height="84" rx="5" fill="none" stroke={WHITE} strokeWidth="3" />
          <text
            x="60"
            y="78"
            textAnchor="middle"
            fill={WHITE}
            fontFamily="Bricolage Grotesque, sans-serif"
            fontWeight="800"
            fontSize="60"
          >
            P
          </text>
        </svg>
      );

    case 'bus-stop':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="16" y="10" width="88" height="100" rx="8" fill={BLUE} />
          <rect x="26" y="20" width="68" height="68" rx="4" fill={WHITE} />
          {/* Bus icon */}
          <rect x="36" y="34" width="48" height="36" rx="5" fill={INK} />
          <rect x="41" y="40" width="38" height="14" rx="2" fill={WHITE} />
          <circle cx="44" cy="63" r="3" fill={YELLOW} />
          <circle cx="76" cy="63" r="3" fill={YELLOW} />
          <rect x="41" y="70" width="7" height="7" rx="1.5" fill={INK} />
          <rect x="72" y="70" width="7" height="7" rx="1.5" fill={INK} />
          <text x="60" y="103" textAnchor="middle" fill={WHITE} fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="10.5">
            BUS STOP
          </text>
        </svg>
      );

    case 'first-aid':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="16" y="10" width="88" height="100" rx="8" fill={BLUE} />
          <rect x="26" y="20" width="68" height="68" rx="4" fill={WHITE} />
          <rect x="52" y="30" width="16" height="48" rx="2" fill={RED} />
          <rect x="36" y="46" width="48" height="16" rx="2" fill={RED} />
          <text x="60" y="103" textAnchor="middle" fill={WHITE} fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="10.5">
            FIRST AID
          </text>
        </svg>
      );

    case 'eating-place':
    default:
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="16" y="10" width="88" height="100" rx="8" fill={BLUE} />
          <rect x="26" y="20" width="68" height="68" rx="4" fill={WHITE} />
          {/* Fork & Spoon */}
          <path d="M46,32 L46,48 M50,32 L50,48 M54,32 L54,48 M46,48 Q50,53 54,48 M50,52 L50,76" stroke={INK} strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <ellipse cx="70" cy="41" rx="6" ry="9" fill={INK} />
          <line x1="70" y1="50" x2="70" y2="76" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <text x="60" y="103" textAnchor="middle" fill={WHITE} fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="10.5">
            EATING
          </text>
        </svg>
      );
  }
};
