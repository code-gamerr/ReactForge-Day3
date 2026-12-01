import { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount) return;

    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount)
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="container">
      <div className="content-wrapper">
        <h1 className="title">Expense Tracker</h1>
        
        <form onSubmit={handleSubmit} className="form-card">
          <input 
            type="text" 
            placeholder="Expense name" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-field"
            required
          />
          
          <input 
            type="number" 
            placeholder="Amount (₹)" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input-field"
            min="0"
            step="0.01"
            required
          />

          <button type="submit" className="add-button">
            Add Expense
          </button>
        </form>

        <div className="total-section">
          <h2 className="total-text">Total: ₹{total.toFixed(2)}</h2>
        </div>

        {expenses.length > 0 && (
          <div className="expense-list">
            {expenses.map((item) => (
              <div key={item.id} className="expense-item">
                <div className="expense-info">
                  <span className="expense-title">{item.title}</span>
                  <span className="expense-amount">₹{item.amount.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => deleteExpense(item.id)}
                  className="delete-button"
                  aria-label={`Delete ${item.title}`}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
