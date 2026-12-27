import { useState } from "react";

interface Habit {
  id: string;
  title: string;
  isCompleted: boolean;
  streak: number;
  category: string;
}

const INITIAL_HABITS: Habit[] = [
  {
    id: crypto.randomUUID(),
    title: "Заправить кровать",
    isCompleted: false,
    streak: 0,
    category: "Быт",
  },
  {
    id: crypto.randomUUID(),
    title: "Выпить воду",
    isCompleted: true,
    streak: 365,
    category: "Питание",
  },
  {
    id: crypto.randomUUID(),
    title: "Почистить зубы",
    isCompleted: true,
    streak: 12,
    category: "Здоровье",
  },
  {
    id: crypto.randomUUID(),
    title: "Сделать коммит",
    isCompleted: true,
    streak: 4,
    category: "Учеба",
  },
  {
    id: crypto.randomUUID(),
    title: "Холодный душ",
    isCompleted: false,
    streak: 0,
    category: "Здоровье",
  },
  {
    id: crypto.randomUUID(),
    title: "Отжимания",
    isCompleted: true,
    streak: 1,
    category: "Здоровье",
  },
];

export const HabitTracker = () => {
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [selectedCategory, setSelectedCategory] = useState("Все");

  const toggleCompleted = (idToToggle: string) => {
    setHabits(
      habits.map((habit) =>
        idToToggle === habit.id
          ? { ...habit, isCompleted: !habit.isCompleted }
          : habit,
      ),
    );
  };

  const deleteHabit = (id: string) => {
    setHabits(habits.filter((habit) => habit.id !== id));
  };

  const clearCompletedAll = () => {
    setHabits(habits.map((habit) => ({ ...habit, isCompleted: false })));
  };

  const addStreakToCompleted = () => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.isCompleted === true
          ? { ...habit, streak: habit.streak + 1 }
          : habit,
      ),
    );
  };

  const uniqueCategories = Array.from(
    new Set(habits.map((habit) => habit.category)),
  );

  const longStreak = habits.some((habit) => habit.streak > 30);

  const filteredHabits =
    selectedCategory === "Все"
      ? habits
      : habits.filter((habit) => habit.category === selectedCategory);

  const longHabit = habits.find((habit) => habit.streak > 10)?.title;

  const hasStudyCategory = uniqueCategories.includes("Учеба");

  return (
    <div>
      <h3>Выбор категории:</h3>
      <button
        onClick={() => setSelectedCategory("Все")}
        disabled={selectedCategory === "Все"}
      >
        Все
      </button>
      {uniqueCategories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          disabled={selectedCategory === category}
        >
          {category}
        </button>
      ))}
      <hr />
      <button onClick={clearCompletedAll}>
        Сброс выполнения всех привычек
      </button>
      <ul>
        {filteredHabits.map((habit) => (
          <li key={habit.id}>
            <h2>{habit.title}</h2>
            <input
              type="checkbox"
              checked={habit.isCompleted}
              onChange={() => toggleCompleted(habit.id)}
            />
            <p>Категория: {habit.category}</p>
            <p>Дней подряд: {habit.streak}</p>
            <button onClick={() => deleteHabit(habit.id)}>Удалить</button>
          </li>
        ))}
      </ul>
      <p>
        Выполнено: {habits.filter((habit) => habit.isCompleted === true).length}{" "}
        из {habits.length}
      </p>
      <p>
        Общая сумма дней подряд:{" "}
        {habits.reduce((acc, cur) => acc + cur.streak, 0)}
      </p>
      <p>{longStreak ? "Есть долгая привычка!" : "Долгих привычек пока нет"}</p>
      <p>
        Привычки из категории "Здоровье":{" "}
        {habits
          .filter((habit) => habit.category === "Здоровье")
          .map((habit) => habit.title)
          .join(", ")}
      </p>
      <p>
        Невыполненные привычки:{" "}
        {habits
          .filter((habit) => habit.isCompleted === false)
          .map((habit) => habit.title)
          .join(", ")}
      </p>
      <p>
        Ваша лучшая привычка:{" "}
        {habits.toSorted((a, b) => b.streak - a.streak)[0]?.title}
      </p>
      <button onClick={addStreakToCompleted}>
        Добавить +1 к серии у выполненных привычек
      </button>
      <p>Список уникальных категорий: {uniqueCategories.join(", ")}</p>
      <p>Длинная привычка: {longHabit ? longHabit : "Не найдено"}</p>
      <p>
        {hasStudyCategory ? 'Есть категория "Учеба"' : 'Категории "Учеба" нет'}
      </p>
    </div>
  );
};
