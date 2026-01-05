import { CounterState } from "@/types";
import { excelUtils } from "@/utils/excelHelper";
import { useMemo, useState, useTransition, useEffect } from "react";

/*
 * هوک سفارشی برای مدیریت تراکنش‌ها با قابلیت افزودن، حذف، صادرات و واردات داده‌ها
 */
export function useTransitions() {
  const STORAGE_KEY = "preview_project_transactions";

  /* مدیریت حالت تراکنش‌ها با بارگذاری از localStorage */
  const [transition, setTransition] = useState<CounterState[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as CounterState[];
      }
    } catch {}
    return [];
  });

  /* همگام‌سازی تراکنش‌ها با localStorage هنگام تغییر */
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transition));
    } catch {}
  }, [transition]);
  const [isPending, startTransition] = useTransition();

  /* محاسبه موجودی کل با استفاده از useMemo برای بهینه‌سازی */
  const totalBalance = useMemo(() => {
    return transition.reduce((acc, entry) => {
      return entry.type === "income" ? acc + entry.price : acc - entry.price;
    }, 0);
  }, [transition]);

  /* افزودن تراکنش جدید */
  const handleAddTransition = (newEntry: CounterState) => {
    startTransition(() => {
      setTransition((prevEntries) => [newEntry, ...prevEntries]);
    });
  };

  /* حذف تراکنش بر اساس شناسه */
  const handleDeleteTransition = (id: string) => {
    startTransition(() => {
      setTransition((prevEntries) =>
        prevEntries.filter((entry) => entry.id !== id)
      );
    });
  };

  /* صادرات داده‌ها به فایل اکسل */
  const handleExportData = () => excelUtils.export(transition);

  /* واردات داده‌ها از فایل اکسل */
  const handleImportData = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const data = await excelUtils.parseFile(file);
    startTransition(() => {
      setTransition(data);
    });
  };

  /* بازگرداندن مقادیر و توابع مدیریت تراکنش‌ها */
  return {
    transition,
    totalBalance,
    isPending,
    handleAddTransition,
    handleDeleteTransition,
    handleExportData,
    handleImportData,
  };
}
