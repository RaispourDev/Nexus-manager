"use client";

import { CounterState, moneyType } from "@/types/type";
import { useState } from "react";

export default function EntryModal({
  isOpen,
  onClose,
  onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (entry: CounterState) => void;
}) {
  const [selectedType, setSelectedType] = useState<moneyType>("expense");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newEntry: CounterState = {
      category: (formData.get("category") as string) || "",
      type: (formData.get("type") as moneyType) || "expense",
      time: (formData.get("time") as string) || "",
      price: Number(formData.get("price")) || 0,
      note: (formData.get("note") as string) || "",
      totalIncome: 0,
      totalExpense: 0,
      balance: 0,
    };
    onSave(newEntry);
    onClose();
  };

  return (
    <>
      {isOpen ? (
        <main className="flex flex-col gap-4 min-h-screen items-center justify-between p-24 text-2xl bg-green-900 text-yellow-950 font-semibold">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 w-full max-w-md shadow-xl p-8 bg-orange-600 rounded-2xl"
          >
            <input
              className="border-2 border-orange-700 p-3 rounded-lg bg-orange-50 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              type="text"
              name="category"
              placeholder="Category"
              autoComplete="off"
            />
            <select
              className="border-2 border-orange-700 p-3 rounded-lg bg-orange-50 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              name="type"
              defaultValue="expense"
              onChange={(e) => setSelectedType(e.target.value as moneyType)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <input
              className="border-2 border-orange-700 p-3 rounded-lg bg-orange-50 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              type="datetime-local"
              name="time"
              placeholder="Time"
              autoComplete="off"
            />
            <input
              className="border-2 border-orange-700 p-3 rounded-lg bg-orange-50 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              type="number"
              name="price"
              placeholder="Price"
              autoComplete="off"
            />
            <input
              className="border-2 border-orange-700 p-3 rounded-lg bg-orange-50 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              type="text"
              name="note"
              placeholder="Note"
              autoComplete="off"
            />
            <button type="submit">
              {selectedType === "income" ? "Add Income" : "Add Expense"}
            </button>
            <button
              aria-label="Close"
              className="absolute top-4 right-4 cursor-pointer text-2xl"
              onClick={onClose}
            >
              ×
            </button>
          </form>
        </main>
      ) : null}
    </>
  );
}
