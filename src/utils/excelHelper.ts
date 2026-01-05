"use client";

/*
 * توابع کمکی برای صادرات و واردات داده‌ها به/از فایل اکسل
 */
import * as XLSX from "xlsx";
import { CounterState } from "@/types";

export const excelUtils = {
  export: (data: CounterState[]) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Transactions");
    XLSX.writeFile(wb, "Transitions.xlsx");
  },

  parseFile: (file: File): Promise<CounterState[]> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const json = XLSX.utils.sheet_to_json(
          workbook.Sheets[workbook.SheetNames[0]]
        );
        resolve(json as CounterState[]);
      };
      reader.readAsArrayBuffer(file);
    });
  },
};
