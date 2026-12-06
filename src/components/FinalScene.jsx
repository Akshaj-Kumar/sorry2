import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CardCornerTapes } from './WashiTape';
import CharacterSticker from './CharacterSticker';
import { sound } from '../utils/sound';

export default function FinalScene({ onReplay }) {
  useEffect(() => {
    const colors = ['#f472b6', '#fda4af', '#fde047', '#c4b5fd', '#ffffff'];

    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.58 },
      colors,
    });

    const timer = window.setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.65 },
        colors,
      });
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  const handleReplay = () => {
    sound.playSoftTap();
    onReplay();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 250, damping: 20 }}
      className="w-full flex flex-col items-center justify-center px-4 py-6 gap-5"
    >
      <div className="relative w-full max-w-[560px] min-h-[380px] sm:min-h-[410px] pink-paper rounded-sm px-6 sm:px-10 py-8 flex flex-col items-center justify-between gap-4">
        <CardCornerTapes />

        {/* Top Celebration Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.12, type: 'spring', stiffness: 260, damping: 18 }}
          className="bg-[#faf7f2] px-6 sm:px-8 py-2.5 rounded-2xl shadow-[0_3px_10px_rgba(90,45,70,0.08)] text-center"
        >
          <h1 className="font-hand text-2xl sm:text-[28px] leading-snug text-[#322226]">
            Yayyyy!! Thank you for forgiving
          </h1>
        </motion.div>

        {/* Cute Doodle Holding "you are amazing" Sign */}
        <motion.div
          initial={{ opacity: 0, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18, type: 'spring', stiffness: 240, damping: 16 }}
          className="flex-1 flex items-center justify-center"
        >
          <CharacterSticker id="amazing-doodle" />
        </motion.div>
      </div>

      {/* Subtle replay option below the card */}
      <motion.button
        type="button"
        onClick={handleReplay}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75 }}
        whileHover={{ opacity: 1, scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ delay: 1.1 }}
        className="text-sm font-hand text-[#5a3d46] bg-[#faf7f2]/85 hover:bg-[#faf7f2] px-4 py-1.5 rounded-full shadow-sm border border-[#e7d4dc]"
      >
        Replay from start ↺
      </motion.button>
    </motion.div>
  );
}
