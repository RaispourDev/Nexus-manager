"use client";

import { CounterState, moneyType } from "@/types";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * مودال اضافه کردن تراکنش جدید
 * @param {boolean} isOpen - وضعیت باز یا بسته بودن مودال
 * @param {function} onClose - تابع برای بستن مودال
 * @param {function} onSave - تابع برای ذخیره تراکنش جدید
 * @param {moneyType} defaultType - نوع پیش‌فرض تراکنش (درآمد یا هزینه)
 * @returns
 */
export default function EntryModal({
  isOpen,
  onClose,
  onSave,
  defaultType,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (entry: CounterState) => void;
  defaultType: moneyType;
}) {
  const [selectedType, setSelectedType] = useState<moneyType>(defaultType);
  const priceInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSelectedType(defaultType);
  }, [defaultType]);

  useEffect(() => {
    if (isOpen) {
      priceInputRef.current?.focus();
    }
  }, [isOpen]);

  /*
   مدیریت ارسال فرم 
  */
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newEntry: CounterState = {
      category: (formData.get("category") as string) || "",
      type: (formData.get("type") as moneyType) || "expense",
      time: (formData.get("time") as string) || "",
      price: Number(formData.get("price")) || 0,
      note: (formData.get("note") as string) || "",
      id: crypto.randomUUID(),
      totalIncome: 0,
      totalExpense: 0,
      balance: 0,
    };
    onSave(newEntry);
    onClose();
  };

  /*
   بستن مودال با کلید Escape 
   */
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-30 z-40 transition-opacity md:bg-opacity-20"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="fixed inset-0 z-50 flex items-end md:items-center md:justify-center pointer-events-none">
        {/* Bottom Sheet on Mobile, Card on Desktop */}
        <form
          onSubmit={handleSubmit}
          onClick={(e) => e.stopPropagation()}
          className="pointer-events-auto w-full md:w-full md:max-w-md bg-white rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col md:max-h-screen overflow-hidden md:overflow-visible"
          style={{
            height: "80vh",
            maxHeight: "80vh",
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-4 pb-2 md:hidden border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">
              {selectedType === "income" ? "Add Income" : "Add Expense"}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 active:scale-95 transition-all"
            >
              <X className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>

          {/* Desktop Header */}
          <div className="hidden md:flex items-center justify-between px-6 pt-6 pb-4 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">
              {selectedType === "income" ? "Add Income" : "Add Expense"}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 active:scale-95 transition-all"
            >
              <X className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>

          {/* Form Content */}
          <input type="hidden" name="type" value={selectedType} />
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
            {/* Amount Input - Large & Bold */}
            <div>
              <label className="block text-xs uppercase tracking-wide text-gray-500 font-medium mb-2">
                Amount
              </label>
              <input
                ref={priceInputRef}
                type="number"
                name="price"
                placeholder="0.00"
                step="0.01"
                inputMode="decimal"
                required
                className="w-full text-4xl font-bold tracking-tight text-gray-900 bg-transparent border-b-2 border-gray-300 focus:border-blue-500 outline-none pb-2 placeholder-gray-300 transition-colors"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs uppercase tracking-wide text-gray-500 font-medium mb-2">
                Category
              </label>
              <input
                type="text"
                name="category"
                placeholder="e.g., Groceries, Salary"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>

            {/* Type Selection */}
            <div>
              <label className="block text-xs uppercase tracking-wide text-gray-500 font-medium mb-2">
                Type
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedType("expense")}
                  className={`flex-1 py-3 px-4 rounded-full font-semibold text-sm transition-all active:scale-95 ${
                    selectedType === "expense"
                      ? "bg-red-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  Expense
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedType("income")}
                  className={`flex-1 py-3 px-4 rounded-full font-semibold text-sm transition-all active:scale-95 ${
                    selectedType === "income"
                      ? "bg-green-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  Income
                </button>
              </div>
            </div>

            {/* Date & Time */}
            <div>
              <label className="block text-xs uppercase tracking-wide text-gray-500 font-medium mb-2">
                Date & Time
              </label>
              <input
                type="datetime-local"
                name="time"
                required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>

            {/* Note */}
            <div>
              <label className="block text-xs uppercase tracking-wide text-gray-500 font-medium mb-2">
                Note (Optional)
              </label>
              <input
                type="text"
                name="note"
                placeholder="Add a note..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Footer: Action Buttons */}
          <div className="px-6 py-4 md:py-6 border-t border-gray-100 space-y-3 bg-white">
            <button
              type="submit"
              className={`w-full py-4 px-6 rounded-full font-semibold text-lg text-white transition-all active:scale-95 ${
                selectedType === "income"
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {selectedType === "income" ? "Add Income" : "Add Expense"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 px-6 rounded-full font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-all active:scale-95"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
