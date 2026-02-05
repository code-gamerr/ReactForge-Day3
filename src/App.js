// import { useState } from "react";
// function App()
// {
//   const [title, setTitle] = useState("");
//   const [amount, setAmount]= useState("");
//   const [expenses, setExpenses] = useState([]);

//   const handelSubmit= (e) => {
//     e.preventDefault();

//     const newExpense = {
//       id: Date.now(),
//       title ,
//       amount
//     };

//     setExpenses([...expenses, newExpense])
//     setTitle ("")
//     setAmount("");
//   };

//   return(
//     <div>
//       <h1>Expense Tracker</h1>
//       <form onSubmit={handelSubmit}>
//       <input 
//         type="text" 
//         placeholder="Expense name" 
//         value={title}
//         onChange={(e)=> setTitle(e.target.value)}
//       />
      
//       <input 
//         type="number" 
//         placeholder="Amount" 
//         value={amount}
//         onChange={(e) => setAmount(e.target.value)}
//       />

//       <button>Add Expense</button>
//       </form>
//       <ul>
//         {expenses.map((item)=> (
//           <li key={item.id}>
//             {item.title} - ₹{item.amount}
//           </li>
//         ))
//         }
//       </ul>
//       </div>

//   );
// }

// export default App;
// till line 55 that are core code 

import { useState } from "react";
import "./App.css";
function App()
{
  const [title, setTitle] = useState("");
  const [amount, setAmount]= useState("");
  const [expenses, setExpenses] = useState([]);

  const handelSubmit= (e) => {
    e.preventDefault();

    if (!title || !amount ) return;


    const newExpense = {
      id: Date.now(),
      title ,
      amount:Number(amount)
    };

    setExpenses([...expenses, newExpense])
    setTitle ("")
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  }
  const total = expenses.reduce((sum, exp)=> sum + exp.amount, 0);

  return(

    <div className="container">
      <h1 className="text-3xl font-bold mb-6">Expense Tracker</h1>
    
      <form onSubmit={handelSubmit}
      className="form-card">
      
        
      <input 
        type="text" 
        placeholder="Expense name" 
        value={title}
        onChange={(e)=> setTitle(e.target.value)}
        className="border p-2 w-full mb-3 rounded"
      />

      
      <input 
        type="number" 
        placeholder="Amount" 
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border p-2 w-full mb-3 rounded"
      />


      <button className="bg-red-500 text-white px-4 py-2 rounded w-full">
        Add Expense
        </button>
      </form>
      <div className="expense-item"> 
        {expenses.map((items)=> (
          <div
          key={items.id}
          className="flex justify-between bg-white p-3 mb-2 rounded shadow">
          <span>{items.title} - ₹{items.amount}</span>
          <button
          onClick={() => deleteExpense(items.id)}
          className="text-red-500">
            Delete
          </button>
          </div>
        ))}
      </div>
      <h2 className="text-xl font-semibold mt-4">
        Total: ₹{total}
      </h2>
      </div>

  );
}

export default App;