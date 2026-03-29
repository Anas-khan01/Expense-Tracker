import React from "react";
import type { balanceData } from "./type";

function Header({ balance }: balanceData) {
  return (
    <>
      <header className="header">
        <h1 className="header-title">💰 Expense Tracker</h1>
        <h2 className="header-balance">
          Current Balance : <span>${balance.toFixed(2)}</span>
        </h2>
      </header>
    </>
  );
}

export default Header;
