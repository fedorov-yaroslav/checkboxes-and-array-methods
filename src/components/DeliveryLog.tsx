import { useState } from "react";

interface Delivery {
  id: number;
  district: string;
  distanceKm: number;
  payout: number;
  isRain: boolean;
}

const INITIAL_DELIVERIES: Delivery[] = [
  { id: 1, district: "Центр", distanceKm: 3.2, payout: 240, isRain: false },
  { id: 2, district: "Север", distanceKm: 6.5, payout: 420, isRain: true },
  { id: 3, district: "Центр", distanceKm: 1.8, payout: 180, isRain: true },
  { id: 4, district: "Юг", distanceKm: 8.0, payout: 510, isRain: false },
  { id: 5, district: "Север", distanceKm: 4.5, payout: 310, isRain: false },
];

export const DeliveryLog = () => {
  const [deliveries, setDeliveries] = useState<Delivery[]>(INITIAL_DELIVERIES);
  return (
    <>
      <ul>
        {deliveries.map((delivery) => (
          <li key={delivery.id}>
            <p> Район доставки: {delivery.district}</p>
            <p> Дистанция: {delivery.distanceKm}</p>
            <p> Доход: {delivery.payout}</p>
            {delivery.isRain && <p>Повышенный тариф: Дождь</p>}
          </li>
        ))}
      </ul>
      Доход за сегодня:{" "}
      {deliveries.reduce((acc, delivery) => acc + delivery.payout, 0)}
      <p>
        Число поездок в дождь:{" "}
        {deliveries.filter((delivery) => delivery.isRain === true).length}
      </p>
      <p>
        Поездка на юг:{" "}
        {deliveries.find((delivery) => delivery.district === "Юг")?.payout}
      </p>
      <p>{}</p>
    </>
  );
};
