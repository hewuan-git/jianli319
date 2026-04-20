"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2 } from "lucide-react";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    // Auto play when component mounts (with user interaction requirement)
    audio.play().catch(() => {
      // Auto play blocked, wait for user interaction
    });

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/bg-music.mp3" loop />

      {/* Audio control button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        onClick={togglePlay}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
        aria-label={isPlaying ? "暂停音乐" : "播放音乐"}
      >
        <span className="text-sm text-secondary whitespace-nowrap">
          让我加入topbook吧——求职歌曲
        </span>
        <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center shadow-lg hover:bg-accent-hover transition-colors duration-200">
          {isPlaying ? (
            <Pause className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5 ml-0.5" />
          )}
        </div>
      </motion.button>

      {/* Audio indicator */}
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="fixed bottom-20 right-6 z-50 bg-white dark:bg-bg-secondary px-3 py-2 rounded-lg shadow-md border border-border-light text-sm text-secondary"
        >
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-accent" />
            <span>{isPlaying ? "正在播放" : "点击播放"}</span>
          </div>
        </motion.div>
      )}
    </>
  );
}