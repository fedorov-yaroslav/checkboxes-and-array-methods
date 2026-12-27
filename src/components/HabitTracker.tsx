import { useState } from "react";

interface Habit {
  id: string;
  title: string;
  isCompleted: boolean;
  streak: number;
  category: string;
}

const INITIAL_HABITS = [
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

  const toggleCompleted = (idToToggle: string) => {
    setHabits(
      habits.map((habit) =>
        idToToggle === habit.id
          ? { ...habit, isCompleted: !habit.isCompleted }
          : habit,
      ),
    );
  };

  return (
    <>
      <ul>
        {habits.map((habit) => (
          <li key={habit.id}>
            <h2>{habit.title}</h2>
            <input
              type="checkbox"
              checked={habit.isCompleted}
              onChange={() => toggleCompleted(habit.id)}
            />
            <p>Категория: {habit.category}</p>
            <p>Дней подряд: {habit.streak}</p>
          </li>
        ))}
      </ul>
      <p>Выполнено: {habits.filter((habit) => habit.isCompleted === true).length} из {habits.length}</p>
    </>
  );
};
