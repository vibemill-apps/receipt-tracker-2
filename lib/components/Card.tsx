import { ReceiptCardData } from "@/lib/data";

interface CardProps {
  card: ReceiptCardData;
}

export default function Card({ card }: CardProps) {
  const categoryColors: Record<string, string> = {
    Food: "bg-green-100 text-green-800",
    Transport: "bg-blue-100 text-blue-800",
    Subscriptions: "bg-purple-100 text-purple-800",
    Budget: "bg-red-100 text-red-800",
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200 hover:shadow-lg transition-shadow flex flex-col">
      <div className="flex items-start justify-between mb-2">
        <h2 className="text-md font-semibold text-gray-800 line-clamp-2">
          {card.headline}
        </h2>
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ml-2 ${
            categoryColors[card.category] || "bg-gray-100 text-gray-800"
          }`}
        >
          {card.category}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {card.body}
      </p>
      <div className="mt-auto flex items-center justify-between text-xs text-gray-500">
        <span>${card.amount.toFixed(2)}</span>
        <span>{card.date}</span>
      </div>
      {card.merchant && (
        <div className="text-xs text-gray-400 mt-1">{card.merchant}</div>
      )}
      <div className="text-xs text-gray-400 mt-1 italic truncate">
        {card.source}
      </div>
    </div>
  );
}
