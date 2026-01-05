"use client";

import { useState } from "react";
import EntryModal from "@/components/EntryModal";
import { moneyType } from "@/types";
import TransitionList from "@/components/TransitionList";
import { useTransitions } from "@/hooks/useTransitions";

export default function HomePage() {
  /**
   مدیریت مودال اضافه کردن تراکنش ها
   */
  const [isModalOpen, setIsModalOpen] = useState(false);

  /*
  مدیریت نوع اولیه مودال (درآمد یا هزینه)
  */
  const [initialMode, setInitialMode] = useState<moneyType>("expense");

  /**
   نوع اولیه درامد
   */
  const openAsIncome = () => {
    setInitialMode("income");
    setIsModalOpen(true);
  };

  /*
    نوع اولیه هزینه
   */
  const openAsExpense = () => {
    setInitialMode("expense");
    setIsModalOpen(true);
  };

  /*
   هوک سفارشی برای مدیریت تراکنش ها
   */
  const {
    transition,
    isPending,
    handleAddTransition,
    handleDeleteTransition,
    handleExportData,
    handleImportData,
    totalBalance,
  } = useTransitions();

  return (
    <main className="max-w-4xl mx-auto min-h-screen pb-32 bg-white">
      {/* Header: Centered Balance */}
      <header className="w-full px-6 pt-8 pb-12">
        <div className="text-center">
          {/* Label */}
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
            Total Balance
          </p>

          {/* Amount - Large & Premium */}
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900">
              {totalBalance.toLocaleString()}
            </span>
            <span className="text-2xl md:text-3xl text-gray-700 font-semibold">IRR</span>
          </div>

          {/* Status Badge */}
          <div className="mt-4 inline-flex items-center px-4 py-2 rounded-full bg-gray-50 border border-gray-200">
            <span
              className={`text-sm font-semibold ${
                totalBalance >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {totalBalance >= 0 ? "✓ Positive" : "⚠ Negative"}
            </span>
          </div>
        </div>

        {/* Action Buttons: Export / Import Pills */}
        <div className="flex gap-3 justify-center mt-8">
          <button
            onClick={handleExportData}
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm font-medium transition-all active:scale-95 border border-gray-200"
          >
            📥 Export
          </button>
          <label className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm font-medium transition-all active:scale-95 border border-gray-200 cursor-pointer">
            📤 Import
            <input
              type="file"
              accept=".xlsx, .xls"
              onChange={handleImportData}
              className="hidden"
            />
          </label>
        </div>
      </header>

      {/* The List Component */}
      <div className="px-6">
        <TransitionList
          transactions={transition}
          isPending={isPending}
          onDelete={handleDeleteTransition}
        />
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-4 z-10">
        <button
          className="px-7 py-4 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg font-semibold transition-all active:scale-95 flex items-center gap-2"
          onClick={() => openAsExpense()}
        >
          Add Expense
        </button>
        <button
          className="px-7 py-4 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg font-semibold transition-all active:scale-95 flex items-center gap-2"
          onClick={() => openAsIncome()}
        >
          Add Income
        </button>
      </div>

      {/* Modal logic */}
      {isModalOpen && (
        <EntryModal
          defaultType={initialMode}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleAddTransition}
        />
      )}
    </main>
  );
}
