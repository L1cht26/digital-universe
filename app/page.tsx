// app/page.tsx
import styles from "./page.module.css";

type Skill = {
  name: string;
  level: string;
};

type Goal = {
  title: string;
  status: "todo" | "in-progress" | "done";
};

const skills: Skill[] = [
  { name: "HTML", level: "Базовый" },
  { name: "CSS", level: "Базовый" },
  { name: "Flexbox", level: "В процессе" },
  { name: "JavaScript", level: "Планирую" },
  { name: "React", level: "Планирую" },
];

const goals: Goal[] = [
  { title: "Сделать простую страницу-портфолио", status: "in-progress" },
  { title: "Понять HTML-теги и заголовки", status: "done" },
  { title: "Разобраться с Flexbox", status: "in-progress" },
  { title: "Выучить основы CSS (цвета, отступы, шрифты)", status: "todo" },
  { title: "Посмотреть 1–2 туториала по React", status: "todo" },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Learning Dashboard</h1>
        <p className={styles.subtitle}>
          Маленькая панель прогресса по фронтенду за пару дней 🚀
        </p>
      </header>

      <div className={styles.layout}>
        {/* Левая колонка — профиль */}
        <aside className={styles.sidebar}>
          <div className={styles.profileCard}>
            <div className={styles.avatar}>S</div>
            <div>
              <h2 className={styles.profileName}>Selim Myradov</h2>
              <p className={styles.profileRole}>Frontend beginner</p>
              <p className={styles.profileNote}>
                Цель: понять основы за 3 дня и уверенно говорить на собесе.
              </p>
            </div>
          </div>

          <section className={styles.card}>
            <h3 className={styles.cardTitle}>Сегодняшний фокус</h3>
            <ul className={styles.list}>
              <li className={styles.listItem}>Повторить HTML-теги</li>
              <li className={styles.listItem}>Flexbox: ось, выравнивание, gap</li>
              <li className={styles.listItem}>Читать готовый код и задавать вопросы</li>
            </ul>
          </section>

          <section className={styles.card}>
            <h3 className={styles.cardTitle}>Напоминание</h3>
            <p className={styles.reminder}>
              Главное — не всё знать, а уметь **понимать** код и рассуждать вслух.
            </p>
          </section>
        </aside>

        {/* Правая колонка — контент */}
        <section className={styles.content}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Навыки</h2>
            <ul className={styles.list}>
              {skills.map((skill) => (
                <li key={skill.name} className={styles.listItemRow}>
                  <span>{skill.name}</span>
                  <span className={styles.tag}>{skill.level}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>План на ближайшее время</h2>
            <ul className={styles.list}>
              {goals.map((goal) => (
                <li key={goal.title} className={styles.listItemRow}>
                  <span>{goal.title}</span>
                  <span
                    className={
                      goal.status === "done"
                        ? styles.badgeDone
                        : goal.status === "in-progress"
                        ? styles.badgeProgress
                        : styles.badgeTodo
                    }
                  >
                    {goal.status === "done"
                      ? "Готово"
                      : goal.status === "in-progress"
                      ? "В процессе"
                      : "Ещё не начал"}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Заметка себе</h2>
            <p className={styles.note}>
              Можно не знать половину свойств CSS, но если ты умеешь читать код,
              задавать вопросы и не боишься признаться, что чего-то не знаешь —
              это уже половина успеха на собесе.
            </p>
          </section>
        </section>
      </div>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Selim Myradov</span>
        <span>“Step by step → junior frontend”</span>
      </footer>
    </main>
  );
}