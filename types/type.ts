  //define the type of the counter
  export type moneyType = "expense" | "income";
  export interface CounterState {
    category: string;
    type: moneyType;
    time: string;
    price: number;
    note: string;
    totalIncome: number;
    totalExpense: number;
    balance: number;
  }
