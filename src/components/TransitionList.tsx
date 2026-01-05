import { TransitionListProps } from "@/types";
import { Trash2, TrendingUp, TrendingDown } from "lucide-react";

/**
 * کامپوننت لیست تراکنش‌ها با قابلیت حذف و نمایش وضعیت بارگذاری
 * @param {TransitionListProps} props - خصوصیات کامپوننت شامل لیست تراکنش‌ها، وضعیت بارگذاری و تابع حذف
 * @returns کامپوننت لیست تراکنش‌ها
 */
export default function TransitionList({
  transactions,
  isPending,
  onDelete,
}: TransitionListProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <div className="w-full">
      {isPending && (
        <div className="text-center py-6 animate-pulse">
          <p className="text-gray-500 font-medium">Updating transactions...</p>
        </div>
      )}
      {transactions.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-base">No transactions yet</p>
          <p className="text-gray-300 text-sm mt-1">Add your first income or expense</p>
        </div>
      ) : (
        <div className="space-y-0">
          {transactions.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between px-4 py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors group"
            >
              {/* Left: Icon Circle */}
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    entry.type === "income"
                      ? "bg-green-100"
                      : "bg-red-100"
                  }`}
                >
                  {entry.type === "income" ? (
                    <TrendingUp className="w-6 h-6 text-green-600" strokeWidth={1.5} />
                  ) : (
                    <TrendingDown className="w-6 h-6 text-red-600" strokeWidth={1.5} />
                  )}
                </div>

                {/* Center: Category & Time */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-base truncate">
                    {entry.category || "Uncategorized"}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {formatDate(entry.time)}
                  </p>
                  {entry.note && (
                    <p className="text-xs text-gray-400 mt-1 truncate">{entry.note}</p>
                  )}
                </div>
              </div>

              {/* Right: Amount & Delete */}
              <div className="flex items-center gap-3 ml-4 shrink-0">
                <div className="text-right">
                  <p
                    className={`font-bold text-lg tracking-tight ${
                      entry.type === "income" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {entry.type === "income" ? "+" : "-"}IRR{entry.price.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => onDelete(entry.id)}
                  className="text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-all active:scale-95 p-2"
                  title="Delete transaction"
                >
                  <Trash2 className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
