'use client';

import { useState } from "react";
import styles from "./page.module.css";

type Task = {
  id: number;
  text: string;
};

export default function TodoPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const newTask: Task = {
      id: Date.now(),
      text: trimmed,
    };

    setTasks((prev) => [...prev, newTask]);
    setInput("");
  };

  const removeTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Список задач</h1>

      <div className={styles.card}>
        <div className={styles.inputRow}>
          <input
            className={styles.input}
            placeholder="Что хочу сделать сегодня..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className={styles.button} onClick={addTask}>
            Добавить
          </button>
        </div>

        <ul className={styles.list}>
          {tasks.length === 0 && (
            <li className={styles.empty}>
              Пока задач нет!
            </li>
          )}

          {tasks.map((task) => (
            <li key={task.id} className={styles.item}>
              <span>{task.text}</span>
              <button
                className={styles.delete}
                onClick={() => removeTask(task.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}