"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Snowflake, Gift, Star } from 'lucide-react';

const ChristmasCard = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showMessage, setShowMessage] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Show message after a short delay
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 1000);
    
    // Try to play audio automatically
    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.volume = 0.3;
        audioRef.current.play().catch(error => {
          console.log("Auto-play prevented:", error);
          setIsPlaying(false);
        });
      }
    };
    
    // Play audio when component mounts
    playAudio();
    
    return () => clearTimeout(timer);
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(error => {
          console.log("Play failed:", error);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 flex flex-col items-center justify-center p-4">
      {/* Hidden audio element */}
      <audio ref={audioRef} loop>
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      
      {/* Snowflakes */}
      {[...Array(30)].map((_, i) => (
        <Snowflake
          key={i}
          className="absolute text-white animate-fall"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * -20}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 10}s`,
            opacity: 0.7 + Math.random() * 0.3,
            width: `${10 + Math.random() * 15}px`,
            height: `${10 + Math.random() * 15}px`,
          }}
        />
      ))}

      {/* Christmas Tree - using a custom tree shape */}
      <div className="relative mb-8 animate-bounce-slow">
        <div className="text-green-600 w-24 h-24">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Tree layers */}
            <polygon points="50,0 20,30 80,30" fill="currentColor" />
            <polygon points="50,20 25,50 75,50" fill="currentColor" />
            <polygon points="50,40 30,70 70,70" fill="currentColor" />
            {/* Tree trunk */}
            <rect x="45" y="70" width="10" height="15" fill="#8B4513" />
          </svg>
        </div>
        <Star className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-yellow-400 animate-pulse" size={30} />
      </div>

      {/* Animated Message */}
      <div className={`text-center mb-8 transition-all duration-1000 ${showMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-glow">
          Merry Christmas!
        </h1>
        <p className="text-xl md:text-2xl text-red-200 font-light">
          Wishing you joy and peace this holiday season
        </p>
      </div>

      {/* Animated Gifts */}
      <div className="flex space-x-4 mb-8">
        {[...Array(3)].map((_, i) => (
          <Gift
            key={i}
            className="text-red-500 animate-bounce"
            style={{
              animationDelay: `${i * 0.2}s`,
              animationDuration: '2s',
              width: '40px',
              height: '40px',
            }}
          />
        ))}
      </div>

      {/* Music Control */}
      <button
        onClick={toggleMusic}
        className="mt-4 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center space-x-2 transition-all transform hover:scale-105 active:scale-95"
      >
        <div className={`w-4 h-4 ${isPlaying ? 'bg-white' : 'border-l-8 border-l-white border-t-4 border-t-transparent border-b-4 border-b-transparent'}`}></div>
        <span>{isPlaying ? 'Pause Music' : 'Play Music'}</span>
      </button>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-4 w-8 h-8 rounded-full bg-red-500 animate-ping opacity-20"></div>
      <div className="absolute bottom-20 right-6 w-6 h-6 rounded-full bg-yellow-400 animate-ping opacity-30"></div>
      <div className="absolute top-1/3 right-10 w-4 h-4 rounded-full bg-green-400 animate-ping opacity-40"></div>
    </div>
  );
};

export default ChristmasCard;