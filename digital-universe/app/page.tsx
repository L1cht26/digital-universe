"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";

const PRESETS = [
  { label: "25 мин — фокус", minutes: 25 },
  { label: "15 мин — учёба", minutes: 15 },
  { label: "5 мин — перерыв", minutes: 5 },
];

export default function FocusPage() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [activePreset, setActivePreset] = useState(25);

  // Таймер — каждую секунду уменьшаем секунды, пока запущен
  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning]);

  // Переключение пресета (25/15/5 минут)
  const handlePresetClick = (minutes: number) => {
    setActivePreset(minutes);
    setSecondsLeft(minutes * 60);
    setIsRunning(false);
  };

  // Старт/пауза
  const toggleRunning = () => {
    setIsRunning((prev) => !prev);
  };

  // Сброс
  const handleReset = () => {
    setSecondsLeft(activePreset * 60);
    setIsRunning(false);
  };

  const minutes = Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (secondsLeft % 60).toString().padStart(2, "0");

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Nebula Focus</h1>
        <p className={styles.subtitle}>
          Космический фокус-таймер. Выбери режим и просто делай свои 25 минут.
        </p>

        <div className={styles.presets}>
          {PRESETS.map((preset) => (
            <button
              key={preset.minutes}
              className={
                preset.minutes === activePreset
                  ? `${styles.presetButton} ${styles.presetButtonActive}`
                  : styles.presetButton
              }
              onClick={() => handlePresetClick(preset.minutes)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className={styles.timer}>
          <span className={styles.time}>
            {minutes}:{seconds}
          </span>
        </div>

        <div className={styles.actions}>
          <button className={styles.mainButton} onClick={toggleRunning}>
            {isRunning ? "Пауза" : "Старт"}
          </button>
          <button className={styles.secondaryButton} onClick={handleReset}>
            Сброс
          </button>
        </div>

        <p className={styles.tip}>
          Совет: пока идёт таймер — никакого телефона, только одна задача.
        </p>
      </div>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Selim Myradov — тренирую фокус в космосе.</p>
      </footer>
    </main>
  );
}