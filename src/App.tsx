import React, { useEffect, useState } from "react";
import Header from "./component/Header";
import "./App.css";
import TransactionForm from "./component/TransactionForm";
import type { Transaction } from "./component/type";
import type { TransactionProps } from "./component/type";
import TransactionList from "./component/TransactionList";
import Balance from "./component/Balance";

function App() {
  const [balance, setBalance] = useState<number>(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const addTransaction = (transaction: { text: string; amount: number }) => {
    const newTransaction = {
      id: Date.now(),
      text: transaction.text,
      amount: transaction.amount,
    };
    setTransactions([newTransaction, ...transactions]);
  };

  useEffect(() => {
    const storeData = localStorage.getItem("transactions");
    if (storeData) {
      setTransactions(JSON.parse(storeData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const deleteTransaction = (id: number) => {
    const updated = transactions.filter((item) => item.id !== id);
    setTransactions(updated);
  };

  const amounts = transactions.map((t) => t.amount);
  const total = amounts.reduce((acc, val) => acc + val, 0);

  return (
    <div className="app-container">
      <Header balance={total} />

      <TransactionForm addTransaction={addTransaction} />
      <Balance transactions={transactions} />
      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
      />
    </div>
  );
}

export default App;
