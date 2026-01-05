/*
 تایپ ورودی برای تراکنش تا بر اساس اون رایط کابری را دوستانه تر کنیم
 */
export type moneyType = "expense" | "income";

/*
 تایپ داده های اصلی تراکنش ها
*/
export interface CounterState {
  category: string;
  type: moneyType;
  time: string;
  price: number;
  note: string;
  totalIncome: number;
  totalExpense: number;
  balance: number;
  id: string;
}

/*
 تایپ لیست تراکنش ها
*/
export interface TransitionListProps {
  transactions: CounterState[];
  isPending: boolean;
  onDelete: (id: string) => void;
}
