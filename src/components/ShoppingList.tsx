import { useState } from "react";

export const ShoppingList = () => {
  const [shoppingList, setShoppingList] = useState([
    {
      id: crypto.randomUUID(),
      title: "Хлеб",
      bought: false,
    },
    {
      id: crypto.randomUUID(),
      title: "Молоко",
      bought: false,
    },
    {
      id: crypto.randomUUID(),
      title: "Яйца",
      bought: false,
    },
  ]);

  const togglePurchase = (id: string) => {
    setShoppingList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item,
      ),
    );
  };

  const hasBought = shoppingList.some((item) => item.bought);

  const allBought = shoppingList.every((item) => item.bought);

  const remainingItems = shoppingList.filter((item) => item.bought === false);

	const nextItem = shoppingList.find(item => item.bought === false);

  return (
    <div>
      <ul>
        {shoppingList.map((item) => (
          <li key={item.id}>
            <input
              type="checkbox"
              checked={item.bought}
              onChange={() => togglePurchase(item.id)}
            />
            {item.title}
          </li>
        ))}
      </ul>
      {hasBought && <p>"Уже что-то куплено"</p>}
      {remainingItems.length > 0 && (
        <p>Осталось купить: {remainingItems.length}</p>
      )}
      {nextItem && <p>Следующая покупка: {nextItem.title}</p>}
      {allBought && <p>"Все куплено! ☺️"</p>}
    </div>
  );
};
