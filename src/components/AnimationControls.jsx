import './AnimationControls.css';

const SPEEDS = [
  { key: 'slow',   label: '🐢 느리게' },
  { key: 'normal', label: '😸 보통' },
  { key: 'fast',   label: '🚀 빠르게' },
];

export default function AnimationControls({ isPlaying, onToggle, speed, onSpeedChange }) {
  return (
    <div className="controls" role="group" aria-label="애니메이션 제어">
      <button
        className={`toggle-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        <span className="btn-icon" aria-hidden="true">{isPlaying ? '⏸' : '▶'}</span>
        <span>{isPlaying ? '정지' : '시작'}</span>
      </button>

      <div className="speed-group" role="group" aria-label="속도 선택">
        {SPEEDS.map(({ key, label }) => (
          <button
            key={key}
            className={`speed-btn ${speed === key ? 'active' : ''}`}
            onClick={() => onSpeedChange(key)}
            aria-pressed={speed === key}
            aria-label={`속도: ${label}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
