"use client";

import { useState, CSSProperties } from "react";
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
<div className="w-screen h-screen p-2 bg-transparent overflow-hidden">
      
      {/* MAIN GADGET BOX */}
      <main className="w-full h-full bg-white/70 backdrop-blur-xl rounded-[40px] border border-white/40 shadow-2xl flex flex-col overflow-hidden relative">
        
        {/* DRAGGABLE HEADER */}
        <header
          className="w-full px-6 pt-10 pb-6 cursor-move shrink-0"
          style={{ WebkitAppRegion: "drag" } as CSSProperties}
        >
          <div className="text-center">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">
              Total Balance
            </p>

            <div className="flex items-baseline justify-center gap-1">
              <span className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                {totalBalance.toLocaleString()}
              </span>
              <span className="text-lg font-bold text-gray-600">IRR</span>
            </div>

            <div className={`mt-3 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${
              totalBalance >= 0 ? "bg-green-50 border-green-200 text-green-600" : "bg-red-50 border-red-200 text-red-600"
            }`}>
              {totalBalance >= 0 ? "✓ Positive" : "⚠ Negative"}
            </div>
          </div>

          {/* NO-DRAG BUTTONS */}
          <div className="flex gap-3 justify-center mt-6">
            <button
              style={{ WebkitAppRegion: "no-drag" } as CSSProperties}
              onClick={handleExportData}
              className="px-5 py-2 bg-white/50 hover:bg-white text-gray-700 rounded-full text-xs font-bold transition-all active:scale-95 border border-white/20 shadow-sm"
            >
              📥 Export
            </button>
            <label
              style={{ WebkitAppRegion: "no-drag" } as CSSProperties}
              className="px-5 py-2 bg-white/50 hover:bg-white text-gray-700 rounded-full text-xs font-bold transition-all active:scale-95 border border-white/20 shadow-sm cursor-pointer"
            >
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

        {/* SCROLLABLE LIST AREA */}
        <div 
          className="flex-1 overflow-y-auto px-6 pb-32 no-scrollbar"
          style={{ WebkitAppRegion: "no-drag" } as CSSProperties}
        >
          <TransitionList
            transactions={transition}
            isPending={isPending}
            onDelete={handleDeleteTransition}
          />
        </div>

        {/* FLOATING ACTION BUTTONS */}
        <div 
          className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-20 px-6"
          style={{ WebkitAppRegion: "no-drag" } as CSSProperties}
        >
          <button
            className="flex-1 py-4 bg-red-500 hover:bg-red-600 text-white rounded-2xl shadow-xl font-bold transition-all active:scale-95 text-sm"
            onClick={() => openAsExpense()}
          >
            - Expense
          </button>
          <button
            className="flex-1 py-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl shadow-xl font-bold transition-all active:scale-95 text-sm"
            onClick={() => openAsIncome()}
          >
            + Income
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
    </div>
  );}
