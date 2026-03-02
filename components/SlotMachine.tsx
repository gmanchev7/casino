'use client';

import { useState, useEffect } from 'react';
import styles from './SlotMachine.module.css';

const symbols = ['💎', '🍒', '🍋', '⭐', '7️⃣', '🔔', '🍀', '💰'];
const prizes = ['€30', '€50', '€100', '€250', '€500'];

export default function SlotMachine({ onWin, isSpinning }: { onWin: (prize: string) => void; isSpinning: boolean }) {
  const [reels, setReels] = useState([0, 1, 2]);
  const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    if (isSpinning && !spinning) {
      spin();
    }
  }, [isSpinning]);

  const spin = () => {
    setSpinning(true);

    const interval = setInterval(() => {
      setReels([
        Math.floor(Math.random() * symbols.length),
        Math.floor(Math.random() * symbols.length),
        Math.floor(Math.random() * symbols.length)
      ]);
    }, 100);

    setTimeout(() => clearInterval(interval), 1000);
    setTimeout(() => setReels([Math.floor(Math.random() * symbols.length), reels[1], reels[2]]), 1000);
    setTimeout(() => setReels([reels[0], Math.floor(Math.random() * symbols.length), reels[2]]), 1500);
    setTimeout(() => {
      setReels([reels[0], reels[1], Math.floor(Math.random() * symbols.length)]);
      setSpinning(false);
      setTimeout(() => onWin(prizes[Math.floor(Math.random() * prizes.length)]), 500);
    }, 2000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.display}>
        <div className={styles.reelsWrapper}>
          {reels.map((reel, idx) => (
            <div key={idx} className={`${styles.reel} ${spinning ? styles.spinning : ''}`}>
              {symbols[reel]}
            </div>
          ))}
        </div>

        <div className={styles.lights}>
          {[0, 1, 2, 3, 4].map(i => (
            <div key={i} className={`${styles.light} ${spinning ? styles.active : ''}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
