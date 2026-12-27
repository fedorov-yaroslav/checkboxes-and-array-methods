import { useState } from "react";

interface Game {
  id: string;
  title: string;
  genre: string;
  rating: number;
  isCompleted: boolean;
}

const INITIAL_GAMES: Game[] = [
  {
    id: crypto.randomUUID(),
    title: "CS2",
    genre: "Шутер",
    rating: 8.5,
    isCompleted: false,
  },
  {
    id: crypto.randomUUID(),
    title: "Dota 2",
    genre: "MOBA",
    rating: 8.8,
    isCompleted: false,
  },
  {
    id: crypto.randomUUID(),
    title: "Hades",
    genre: "Рогалик",
    rating: 9.4,
    isCompleted: true,
  },
  {
    id: crypto.randomUUID(),
    title: "Hollow Knight",
    genre: "Метроидвания",
    rating: 9.5,
    isCompleted: true,
  },
  {
    id: crypto.randomUUID(),
    title: "Portal 2",
    genre: "Головоломка",
    rating: 9.6,
    isCompleted: true,
  },
];

export const GameList = () => {
  const [games, setGames] = useState(INITIAL_GAMES);

	const firstCompletedIndex = games.findIndex((game) => game.isCompleted === false)

  return (
    <div>
      <p>
        Первая игра с рейтингом выше 9:{" "}
        {games.find((game) => game.rating > 9)?.title ?? "Не найдено"}
      </p>
      <p>
        Проверим. Есть ли в списке MOBA:{" "}
        {games.map((game) => game.genre).includes("MOBA") ? "Есть" : "Нет"}
      </p>
      <p>
        Проверим. Все ли игры в списке имеют рейтинг не ниже 8:{" "}
        {games.every((game) => game.rating >= 8) ? "Да" : "Нет"}
      </p>
      <p>Индекс первой пройденной игры: {firstCompletedIndex !== -1 ? firstCompletedIndex : 'Пройденных игр нет'}</p>
    </div>
  );
};
