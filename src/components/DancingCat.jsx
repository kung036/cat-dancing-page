import { useEffect, useRef } from 'react';
import './DancingCat.css';

const NOTES = ['♪', '♫', '♩', '♬', '🎵'];

function MusicalNote({ note, style }) {
  return (
    <span className="musical-note" style={style} aria-hidden="true">
      {note}
    </span>
  );
}

function Sparkle({ style }) {
  return <span className="sparkle" style={style} aria-hidden="true">✦</span>;
}

export default function DancingCat({ isPlaying, speedMultiplier }) {
  const notes = [
    { note: NOTES[0], style: { top: '5%',  left: '10%', animationDelay: '0s',    animationDuration: `${2.2 * speedMultiplier}s`, color: '#FFD700' } },
    { note: NOTES[1], style: { top: '8%',  right: '12%', animationDelay: '0.5s', animationDuration: `${2.5 * speedMultiplier}s`, color: '#FF9BD2' } },
    { note: NOTES[2], style: { top: '15%', left: '5%',  animationDelay: '1s',    animationDuration: `${2.0 * speedMultiplier}s`, color: '#87CEEB' } },
    { note: NOTES[3], style: { top: '10%', right: '5%', animationDelay: '1.5s',  animationDuration: `${2.8 * speedMultiplier}s`, color: '#98FB98' } },
    { note: NOTES[4], style: { top: '3%',  left: '45%', animationDelay: '0.8s',  animationDuration: `${2.3 * speedMultiplier}s`, color: '#FFB347' } },
  ];

  const sparkles = [
    { style: { top: '20%', left: '15%',  animationDelay: '0.2s',  animationDuration: `${1.5 * speedMultiplier}s`, color: '#FFD700', fontSize: '18px' } },
    { style: { top: '25%', right: '18%', animationDelay: '0.7s',  animationDuration: `${1.8 * speedMultiplier}s`, color: '#FF9BD2', fontSize: '14px' } },
    { style: { top: '40%', left: '8%',   animationDelay: '1.1s',  animationDuration: `${1.3 * speedMultiplier}s`, color: '#87CEEB', fontSize: '20px' } },
    { style: { top: '35%', right: '8%',  animationDelay: '0.4s',  animationDuration: `${1.6 * speedMultiplier}s`, color: '#98FB98', fontSize: '16px' } },
  ];

  return (
    <div className={`cat-scene ${isPlaying ? 'playing' : 'paused'}`} role="img" aria-label="춤추는 고양이">
      {/* 배경 파동 */}
      {isPlaying && (
        <>
          <div className="ripple" style={{ animationDuration: `${2 * speedMultiplier}s` }} aria-hidden="true" />
          <div className="ripple" style={{ animationDuration: `${2 * speedMultiplier}s`, animationDelay: `${speedMultiplier}s` }} aria-hidden="true" />
        </>
      )}

      {/* 음표들 */}
      {isPlaying && notes.map((n, i) => (
        <MusicalNote key={i} note={n.note} style={n.style} />
      ))}

      {/* 반짝이들 */}
      {isPlaying && sparkles.map((s, i) => (
        <Sparkle key={i} style={s.style} />
      ))}

      {/* 고양이 SVG */}
      <div
        className="cat-wrapper"
        style={{ animationDuration: `${0.8 * speedMultiplier}s` }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 200 240"
          className="cat-svg"
          aria-hidden="true"
        >
          {/* Body */}
          <ellipse cx="100" cy="162" rx="55" ry="60" fill="#FF9B54" />

          {/* Head */}
          <circle cx="100" cy="85" r="45" fill="#FF9B54" />

          {/* Left ear */}
          <polygon points="62,50 48,15 82,45" fill="#FF9B54" className={isPlaying ? 'ear-left' : ''} style={{ transformOrigin: '65px 48px', animationDuration: `${0.6 * speedMultiplier}s` }} />
          <polygon points="65,48 55,25 78,44" fill="#FFB8B8" />

          {/* Right ear */}
          <polygon points="138,50 152,15 118,45" fill="#FF9B54" className={isPlaying ? 'ear-right' : ''} style={{ transformOrigin: '135px 48px', animationDuration: `${0.6 * speedMultiplier}s` }} />
          <polygon points="135,48 145,25 122,44" fill="#FFB8B8" />

          {/* Face patch */}
          <ellipse cx="100" cy="97" rx="28" ry="22" fill="#FFE0CC" />

          {/* Eyes */}
          <g className={isPlaying ? 'eyes-blink' : ''} style={{ animationDuration: `${3 * speedMultiplier}s` }}>
            <ellipse cx="85" cy="80" rx="9" ry="10" fill="#2D2D2D" />
            <ellipse cx="115" cy="80" rx="9" ry="10" fill="#2D2D2D" />
            <circle cx="88" cy="77" r="3" fill="white" />
            <circle cx="118" cy="77" r="3" fill="white" />
          </g>

          {/* Happy mouth */}
          <path d="M93,98 Q100,106 107,98" stroke="#2D2D2D" strokeWidth="2" fill="none" />
          <path d="M89,97 Q93,98 93,98" stroke="#2D2D2D" strokeWidth="1.5" fill="none" />
          <path d="M111,97 Q107,98 107,98" stroke="#2D2D2D" strokeWidth="1.5" fill="none" />

          {/* Nose */}
          <polygon points="100,90 96,95 104,95" fill="#FF6B9D" />

          {/* Whiskers left */}
          <line x1="60" y1="93" x2="92" y2="94" stroke="#555" strokeWidth="1.2" opacity="0.6" />
          <line x1="58" y1="99" x2="91" y2="97" stroke="#555" strokeWidth="1.2" opacity="0.6" />
          <line x1="63" y1="105" x2="92" y2="101" stroke="#555" strokeWidth="1.2" opacity="0.6" />

          {/* Whiskers right */}
          <line x1="140" y1="93" x2="108" y2="94" stroke="#555" strokeWidth="1.2" opacity="0.6" />
          <line x1="142" y1="99" x2="109" y2="97" stroke="#555" strokeWidth="1.2" opacity="0.6" />
          <line x1="137" y1="105" x2="108" y2="101" stroke="#555" strokeWidth="1.2" opacity="0.6" />

          {/* Belly */}
          <ellipse cx="100" cy="167" rx="30" ry="35" fill="#FFE0CC" />

          {/* Left arm */}
          <ellipse
            cx="52" cy="148" rx="15" ry="27"
            fill="#FF9B54"
            className={isPlaying ? 'arm-left' : ''}
            style={{ transformOrigin: '52px 128px', animationDuration: `${0.4 * speedMultiplier}s` }}
          />

          {/* Right arm */}
          <ellipse
            cx="148" cy="148" rx="15" ry="27"
            fill="#FF9B54"
            className={isPlaying ? 'arm-right' : ''}
            style={{ transformOrigin: '148px 128px', animationDuration: `${0.4 * speedMultiplier}s` }}
          />

          {/* Left paw */}
          <circle cx="44" cy="170" r="12" fill="#FF9B54" />
          <circle cx="37" cy="175" r="5.5" fill="#FFB8D0" />
          <circle cx="44" cy="178" r="5.5" fill="#FFB8D0" />
          <circle cx="51" cy="175" r="5.5" fill="#FFB8D0" />

          {/* Right paw */}
          <circle cx="156" cy="170" r="12" fill="#FF9B54" />
          <circle cx="149" cy="175" r="5.5" fill="#FFB8D0" />
          <circle cx="156" cy="178" r="5.5" fill="#FFB8D0" />
          <circle cx="163" cy="175" r="5.5" fill="#FFB8D0" />

          {/* Left leg */}
          <ellipse
            cx="75" cy="214" rx="18" ry="22"
            fill="#FF9B54"
            className={isPlaying ? 'leg-left' : ''}
            style={{ transformOrigin: '75px 200px', animationDuration: `${0.4 * speedMultiplier}s` }}
          />
          <ellipse cx="72" cy="232" rx="20" ry="8" fill="#FF8C42" />

          {/* Right leg */}
          <ellipse
            cx="125" cy="214" rx="18" ry="22"
            fill="#FF9B54"
            className={isPlaying ? 'leg-right' : ''}
            style={{ transformOrigin: '125px 200px', animationDuration: `${0.4 * speedMultiplier}s` }}
          />
          <ellipse cx="128" cy="232" rx="20" ry="8" fill="#FF8C42" />

          {/* Tail */}
          <path
            d="M152,188 Q182,162 172,132 Q165,110 180,96"
            stroke="#FF9B54" strokeWidth="13" fill="none" strokeLinecap="round"
            className={isPlaying ? 'tail' : ''}
            style={{ transformOrigin: '152px 188px', animationDuration: `${0.5 * speedMultiplier}s` }}
          />
          <circle cx="183" cy="91" r="10" fill="#FF6B35" />

          {/* Blush */}
          <ellipse cx="73" cy="92" rx="10" ry="6" fill="#FF9BD2" opacity="0.45" />
          <ellipse cx="127" cy="92" rx="10" ry="6" fill="#FF9BD2" opacity="0.45" />
        </svg>
      </div>

      {/* 정지 메시지 */}
      {!isPlaying && (
        <p className="paused-text" aria-live="polite">😴 쉬는 중...</p>
      )}
    </div>
  );
}
