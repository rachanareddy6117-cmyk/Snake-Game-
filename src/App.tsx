/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward } from 'lucide-react';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 200;

const TRACKS = [
  { id: 1, title: 'NEON_PULSE', artist: 'SYNTHWAVE_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'CYBER_DRIFT', artist: 'RETRO_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'DIGITAL_VOID', artist: 'GLITCH_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 4, title: 'MIDNIGHT_RUN', artist: 'NIGHT_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 5, title: 'ELECTRIC_DREAMS', artist: 'DREAM_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  { id: 6, title: 'RETRO_WAVE', artist: 'RETRO_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
  { id: 7, title: 'SYNTH_CITY', artist: 'CITY_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' },
  { id: 8, title: 'FUTURE_BASS', artist: 'BASS_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: 9, title: 'LASER_GRID', artist: 'NEON_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3' },
  { id: 10, title: 'PIXEL_QUEST', artist: 'GAME_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3' },
  { id: 11, title: 'DATA_STREAM', artist: 'CODE_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3' },
  { id: 12, title: 'SYSTEM_OVERRIDE', artist: 'HACK_AI', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3' },
];

export default function App() {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState({ x: 0, y: -1 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameRunning, setGameRunning] = useState(false);
  
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!gameRunning || gameOver) return;

    const moveSnake = () => {
      const newSnake = [...snake];
      const head = { x: newSnake[0].x + direction.x, y: newSnake[0].y + direction.y };

      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true);
        setGameRunning(false);
        return;
      }

      for (let i = 0; i < newSnake.length; i++) {
        if (newSnake[i].x === head.x && newSnake[i].y === head.y) {
          setGameOver(true);
          setGameRunning(false);
          return;
        }
      }

      newSnake.unshift(head);

      if (head.x === food.x && head.y === food.y) {
        setScore(s => s + 10);
        setFood({
          x: Math.floor(Math.random() * GRID_SIZE),
          y: Math.floor(Math.random() * GRID_SIZE)
        });
      } else {
        newSnake.pop();
      }

      setSnake(newSnake);
    };

    const interval = setInterval(moveSnake, INITIAL_SPEED);
    return () => clearInterval(interval);
  }, [snake, direction, gameRunning, gameOver, food]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.play();
      else audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const skipTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  return (
    <div id="app-container" className="min-h-screen bg-bg text-cyan p-8 flex flex-col items-center font-pixel flicker">
      <div className="scanline" />
      <h1 id="app-title" className="text-4xl font-bold mb-8 text-magenta glitch-anim shadow-[0_0_20px_rgba(255,0,255,0.5)]">INIT_SNAKE_BEATS</h1>
      
      <div id="main-interface" className="flex gap-8 items-start">
        <div id="game-window" className="bg-black p-2 border-4 border-cyan shadow-[0_0_15px_rgba(0,255,255,0.3)]">
          <div id="game-grid" style={{ width: GRID_SIZE * CELL_SIZE, height: GRID_SIZE * CELL_SIZE }} className="relative bg-black">
            {snake.map((cell, i) => (
              <div key={i} className="absolute text-xl flex items-center justify-center" style={{ width: CELL_SIZE, height: CELL_SIZE, left: cell.x * CELL_SIZE, top: cell.y * CELL_SIZE }}>🐍</div>
            ))}
            <div id="food-item" className="absolute text-xl flex items-center justify-center" style={{ width: CELL_SIZE, height: CELL_SIZE, left: food.x * CELL_SIZE, top: food.y * CELL_SIZE }}>🍬</div>
          </div>
          <div id="game-controls" className="mt-4 flex justify-between items-center text-sm">
            <span id="score-display">SCORE: {score}</span>
            <button 
              id="game-toggle-btn"
              onClick={() => { setGameOver(false); setSnake([{x:10,y:10}]); setScore(0); setGameRunning(!gameRunning); }}
              className="px-4 py-1 border border-cyan hover:bg-cyan hover:text-black transition"
            >
              {gameOver ? 'REBOOT' : gameRunning ? 'PAUSE' : 'INIT'}
            </button>
          </div>
        </div>

        <div id="music-player" className="w-80 bg-black p-6 border-4 border-magenta shadow-[0_0_15px_rgba(255,0,255,0.3)]">
          <h2 id="player-title" className="text-xl mb-4 text-magenta">AUDIO_STREAM</h2>
          <div id="track-info" className="mb-6">
            <div className="text-sm text-cyan">{TRACKS[currentTrackIndex].title}</div>
            <div className="text-xs text-magenta">{TRACKS[currentTrackIndex].artist}</div>
          </div>
          <div id="player-controls" className="flex gap-4 justify-center mb-6">
            <button id="play-pause-btn" onClick={() => setIsPlaying(!isPlaying)} className="p-3 border border-magenta hover:bg-magenta hover:text-black">
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button id="skip-btn" onClick={skipTrack} className="p-3 border border-magenta hover:bg-magenta hover:text-black">
              <SkipForward size={16} />
            </button>
          </div>
          <div id="track-list" className="h-40 overflow-y-auto text-[10px] text-cyan">
            {TRACKS.map((track, index) => (
              <div 
                key={track.id} 
                className={`cursor-pointer p-1 ${index === currentTrackIndex ? 'text-magenta' : ''}`}
                onClick={() => setCurrentTrackIndex(index)}
              >
                {track.title}
              </div>
            ))}
          </div>
          <audio id="audio-element" ref={audioRef} src={TRACKS[currentTrackIndex].url} />
        </div>
      </div>
    </div>
  );
}
