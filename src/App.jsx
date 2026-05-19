import { useEffect } from 'react';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import './styles/global.css';
import './App.css';

export default function App() {
  const { isPlaying, toggle, speed, changeSpeed, speedMultiplier } = useAnimation();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [toggle]);

  return (
    <main className="app">
      <h1 className="title">
        <span className="title-emoji" aria-hidden="true">🐱</span>
        댄싱 고양이
        <span className="title-emoji" aria-hidden="true">🎶</span>
      </h1>
      <p className="subtitle">스페이스바 또는 버튼으로 제어하세요</p>

      <DancingCat isPlaying={isPlaying} speedMultiplier={speedMultiplier} />

      <AnimationControls
        isPlaying={isPlaying}
        onToggle={toggle}
        speed={speed}
        onSpeedChange={changeSpeed}
      />

      <div className="stars" aria-hidden="true">
        {Array.from({ length: 25 }).map((_, i) => (
          <span
            key={i}
            className="star"
            style={{
              left: `${(i * 37 + 11) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
              animationDelay: `${(i * 0.3) % 3}s`,
              animationDuration: `${1.5 + (i % 5) * 0.4}s`,
              fontSize: `${6 + (i % 5) * 2}px`,
            }}
          />
        ))}
      </div>
    </main>
  );
}
