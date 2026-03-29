import React, { useLayoutEffect } from "react";
import type { TransactionListProps } from "./type";
import "./TransactionList.css";

function TransactionList({
  transactions,
  deleteTransaction,
}: TransactionListProps) {
  return (
    <div className="transaction-list">
      <h2>Transaction History</h2>
      {transactions.length === 0 ? (
        <p className="no-transaction">No Transaction yet</p>
      ) : (
        <ul>
          {transactions.map((item) => (
            <li
              key={item.id}
              className={item.amount > 0 ? "income" : "expense"}
            >
              <span>{item.text}</span>
              <span>
                {item.amount > 0 ? "+" : ""}
                {item.amount} PKR
              </span>
              {
                <button
                  className="delete-btn"
                  onClick={() => deleteTransaction(item.id)}
                >
                  Delete
                </button>
              }
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default TransactionList;
