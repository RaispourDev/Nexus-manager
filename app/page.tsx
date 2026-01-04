"use client"

import { useState } from "react";
import EntryModal from "./components/EntryModal";
import { CounterState } from "@/types/type";

export default function HomePage() {
  //handle the modal open state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  //to store the counter data
  const [transition, setTransition] = useState<CounterState[]>([]);

  const handleAddTransition = (newEntry: CounterState) => {
    setTransition((prevTransitions) => [...prevTransitions, newEntry]);
  };

  return (
    <>
      <div>
        <button
          className="fixed bottom-8 right-8 bg-yellow-500 text-green-900 p-4 rounded-full shadow-lg hover:bg-yellow-600 transition-colors"
          onClick={() => setIsModalOpen(true)}
        >
          Add Entry
        </button>

        {isModalOpen && (
          <EntryModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onSave={handleAddTransition}
          />
        )}
      </div>
    </>
  );
}
