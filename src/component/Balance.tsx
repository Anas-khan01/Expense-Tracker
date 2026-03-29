import React from "react";
import type { BalanceProps, Transaction, balanceData } from "./type";
import "./Balance.css";
function Balance({ transactions }: BalanceProps) {
  const amounts = transactions.map((t) => t.amount);

  const total = amounts.reduce((acc, val) => acc + val, 0);

  const income = amounts
    .filter((amt) => amt > 0)
    .reduce((acc, val) => acc + val, 0);

  const expense = amounts
    .filter((amt) => amt < 0)
    .reduce((acc, val) => acc + val, 0);

  return (
    <div className="balance-container">
      <h2>Current Balance</h2>
      <h3 className={total >= 0 ? "positive" : "negative"}>
        {total >= 0 ? "+" : ""}
        {total} PKR
      </h3>

      <div className="income-expense">
        <div className="income-box">
          <h4>Income</h4>
          <p className="income"> +{income} PKR</p>
        </div>

        <div className="expense-box">
          <h4>Expense</h4>
          <p className="expense">{expense} PKR</p>
        </div>
      </div>
    </div>
  );
}

export default Balance;
