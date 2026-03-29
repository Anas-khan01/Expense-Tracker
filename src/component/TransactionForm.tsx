import React, { useState, type FormEvent } from "react";
import type { TransactionProps } from "./type";
import "./TransactionForm.css";

function TransactionForm({ addTransaction }: TransactionProps) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState<string>("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!text || numericAmount === 0) {
      return alert("Please enter valid data");
    }

    const newTransaction = {
      text,
      amount: numericAmount,
    };

    addTransaction(newTransaction);
    setText("");
    setAmount("");
  };
  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h3>Add new Transcation</h3>
      <div className="form-control">
        <label>Description</label>
        <input
          type="text"
          placeholder="Enter Details"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <div className="form-control">
        <label> Amount </label>
        <input
          type="number"
          placeholder="Enter Price"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <button type="submit" className="btn-add">
        Add Transcation{" "}
      </button>
    </form>
  );
}

export default TransactionForm;
