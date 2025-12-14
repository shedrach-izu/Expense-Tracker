import React from 'react'
import { Settings, Wallet, Copy, TrendingUp, ForkKnifeCrossed, List, Notebook, Menu, Car, ShoppingBag, Receipt, Film, HeartPulse, X, ChartBarIcon, ArrowUpDown, Trash, Network} from 'lucide-react';
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  LineChart, Line, Legend
} from "recharts";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios"


const App = () => {
  const [expenses, setExpenses] = useState([])
  const [type, setType] = useState("");
  const [amount, setAmount] = useState(0);
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [tag, setTag] = useState("");
  const [note, setNote] = useState("");
  const [active, setActive] = useState("Overview");
  const OTA = ["Overview", "Transactions", "Analytics"]
  const categories = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Health"]
  const [isScrolled, setIsScrolled] = useState(false);
  const [openSettings, setOpenSettings] = useState(false)
  const [loading, setLoading] = useState(false)
  const categoryIcon = {
    Food: <ForkKnifeCrossed className="text-red-600" />,
    Transport: <Car className="text-blue-600" />,
    Shopping: <ShoppingBag className="text-green-600" />,
    Bills: <Receipt className="text-purple-600" />,
    Entertainment: <Film className="text-pink-600" />,
    Health: <HeartPulse className="text-red-500" />,
    Salary: <Wallet className="text-green-700" />,
    Other: <Menu className="text-gray-700" />,
  };
  const [pieData, setPieData] = useState([]);
  const [barData, setBarData] = useState([]);
  const [lineData, setLineData] = useState([]);
  const [topExpenses, setTopExpenses] = useState([]);
  const [categoryTotals, setCategoryTotals] = useState([]);
  // COLORS FOR PIE CHART
  const COLORS = ["#8b5cf6", "#ec4899", "#22c55e", "#3b82f6", "#f97316"];
  //const [categories, setCategories] = useState([]);

 // ---------- GROUP BY CATEGORY ----------
  // const categoryTotals = expenses.reduce((acc, expense) => {
  //   acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
  //   return acc;
  // }, {});

  const [food, setFood] = useState("");
  const [transport, setTransport] = useState("");
  const [shopping, setShopping] = useState("")
  const [bill, setBills] = useState("");
  const [entertainment, setEntertainment] = useState("");
  const [health, setHealth] = useState("");
  const [budgets, setBudgets] = useState([]);

  async function handleSaveBudget(e){
    e.preventDefault()
    try {
      let budget = {
        food,
        transport,
        shopping,
        bill,
        entertainment,
        health
      }
      
      const res = await fetch(`http://localhost:9000/api/budget/create-budget`, {
        method: "POST",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify(budget)
      })

      if(!res.ok){
        toast.error("Failed to save budget!")
      }

      // const data = await res.json();
      // setBudgets(data)
      setFood("");
      setTransport("");
      setShopping("");
      setBills("");
      setEntertainment("");
      setHealth("")
      toast.success("Budget saved successfully!")
    } catch (error) {
      console.log(error)
      toast.error("Error saving budget");
    }
  }

  // useEffect(() => {
  //   try {
  //     fetch(`http://localhost:9000/api/budget/summary?month=11&year=2025`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setBudgets(data.summary)
  //       console.log("API Response", data)
  //     })
  //   } catch (error) {
  //     console.log(error)
  //   }
  // }, [])

  // const monthlyBudgetAmt = budgets.filter((b) => b.budgets.amount)
  // const expenseAmt = expenses.filter((e) => e.amount);
  
  // const expenseToMonthlyBudgetAmt = `$${expenseAmt} / ${monthlyBudgetAmt}`

  const categoryData = categoryTotals.map(item => ({
  category: item.category,
  total: item.amount
  }));

  //const progress = (b.spent / b.budget) * 100;





  // ---------- WEEKLY TREND ----------
  // const weeklyData = expenses.map(exp => ({
  //   date: new Date(exp.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  //   amount: exp.amount
  // }));

  // ---------- TOP 5 EXPENSES ----------
  // const top5 = [...expenses]
  //   .sort((a, b) => b.amount - a.amount)
  //   .slice(0, 5);

  // useEffect(() => {
  //   fetch("http://localhost:9000/api/expenses/stats/category")
  //     .then(res => res.json())
  //     .then(data => {
  //       const formatted = data.map(item => ({
  //         category: item._id,
  //         total: item.totalAmount
  //       }));
  //       setPieData(formatted);
  //       setBarData(formatted);
  //     });

  //   fetch("http://localhost:9000/api/expenses/stats/time")
  //     .then(res => res.json())
  //     .then(data => {
  //       const formatted = data.map(item => ({
  //         date: item._id,
  //         amount: item.totalAmount
  //       }));
  //       setLineData(formatted);
  //     });

  //   fetch("http://localhost:9000/api/expenses/top")
  //     .then(res => res.json())
  //     .then(data => setTopExpenses(data));
  // }, []);

  // const computeCategoryTotals = (expenses) => {
  //   const totals = {};

  //   expenses.forEach((expense) => {
  //     // Ensure amount is numeric
  //     const amount = Number(expense.amount) || 0;

  //     if (!totals[expense.category]) {
  //       totals[expense.category] = 0;
  //     }
  //     totals[expense.category] += amount;
  //   });

  //   // Convert totals object to array
  //   return Object.keys(totals).map((key) => ({
  //     category: key,
  //     amount: totals[key],
  //   }));
  // };

  useEffect(() => {
    async function fetchExpense() {
      try {
         const res = await fetch("http://localhost:9000/api/expenses/all");
         const data = await res.json();
         console.log("Expenses", data);
         setExpenses(Array.isArray(data.expenses) ? data.expenses : []);
      } catch (error) {
        console.log(error)
        toast.error("Error fetching expenses!")
      }
    }

    fetchExpense()
  }, [])

  // GET /api/category/all (your route may differ)
useEffect(() => {
  async function getCategories() {
    const res = await fetch("http://localhost:9000/api/categories/all");
    const data = await res.json();
    setCategories(data.categories);
  }
  getCategories();
}, []);


  // useEffect(() => {
  //   try {
  //     fetch("http://localhost:9000/api/expenses/all")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setExpenses(data);
  //       //const totals = computeCategoryTotals(data);
  //       setCategoryTotals(totals);
  //       console.log(data)
  //       setLoading(false)
  //     }).catch(error => console.log(error))
  //   } catch (error) {
  //     console.log(error)
  //     setLoading(true)
  //   }
  // }, [])

  const handleSubmit = async (e) => {
    e.preventDefault();
    const expenseDetails = {
      type, amount: Number(amount), description, category, date, tag, note
    }
  
      try {
        const res = await fetch("http://localhost:9000/api/expenses/create", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(expenseDetails)
        });
        const data = await res.json();
        console.log(data)
        setType("");
        setAmount("");
        setDescription("");
        setCategory("");
        setDate(new Date().toISOString().slice(0, 10));
        setTag("");
        setNote("")
      } catch (error) {
        console.log(error)
      }

  }

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:9000/api/expenses/delete/${id}`, {
       method: "DELETE"
      })

      if(!res.ok){
        throw new Error("Error deleting expense")
      }

      setExpenses(prev => prev.filter(exp => exp._id !== id));
      toast.success("Expense deleted successfully!");

    } catch (error) {
      console.log(error);
      toast.error("Error deleting expense!")
    }
    // fetch(`http://localhost:9000/api/expenses/delete/${id}`, {
    //   method: "DELETE"
    // })
  }

  // Find the total sum of expenses made by a particular user
  const expense = expenses.filter((e) => e.type === "Expense")
  const expenseBal = expense.reduce((prev, curr) => prev + curr.amount, 0)

  // Find the total sum of income made by a particular user
  const income = expenses.filter((e) => e.type === "Income")
  const incomeBal = income.reduce((prev, curr) => prev + curr.amount, 0)

  //Calculate the total balance
  const totalBal = incomeBal - expenseBal;

  return (
    <div className="relative flex flex-col justify-center px-20 py-10">
      {/* Top Navigation */}
      <div className="flex justify-between w-full">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-purple-800 p-4">
            <Wallet className='text-white'/>
          </div>
          <h3 className='text-purple-800 text-lg font-semibold'>Expense Tracker</h3>
        </div>

        <div className="w-12 h-12 p-4 rounded-[50%] flex items-center justify-center bg-blue-700 border-4 border-blue-300 animate-pin">
          <h3 className="text-white font-semibold">IS</h3>
        </div>
      </div>

      {/* EXPENSE DASHBOARD */}
      <div className='mt-10'>

              <div className='flex gap-4'>
                <div className='w-1/3 bg-purple-800 px-4 py-6 rounded-2xl shadow-lg'>
                  <h3 className='text-white text-2xl font-bold'>Balance</h3>
                  <p className='text-white mt-2 text-3xl'>${totalBal}</p>
                </div>
                <div className='w-1/3 bg-green-500 px-4 py-6 rounded-2xl shadow-lg'>
                  <h3 className='text-white text-2xl font-bold'>Total Income</h3>
                  <p className='text-white mt-2 text-3xl'>${incomeBal}</p>
                </div>
                <div className='w-1/3 bg-pink-400 px-4 py-6 rounded-2xl shadow-lg'>
                  <h3 className='text-white text-2xl font-bold'>Total Expenses</h3>
                  <p className='text-white mt-2 text-3xl'>${expenseBal}</p>
                </div>
              </div>

              <div className={`absolut w-full flex justify-aroun mt-15 h-4 py-4 rounded-2xl shadow-lg items-center bg-white gap-3 ${isScrolled ? "z-50 fixed top-0": ""}`}>
                {OTA.map((i) => (
                  <a key={i} className={`cursor-pointer text-center w-1/3 font-bold px-20 py-1 ${active === i ? "bg-purple-800 text-white" : "bg-white"} rounded-2xl`} onClick={(e) => {e.preventDefault(); setActive(i)}}>{i}</a>
                ))}
              </div>

              {active === "Transactions" && (
                <div className="w-full shadow-lg h-fit rounded-2xl mt-6 p-4 relative">
                  {/* Header */}
                  <div className="w-full flex justify-between items-center">
                    <h3 className="text-purple-800 font-semibold text-xl">All Transactions</h3>
                    <button className="bg-red-600 text-white px-4 py-2 rounded-2xl font-semibold">
                      Clear All
                    </button>
                  </div>

                  {/* Search + Filter */}
                  <div className="w-full grid grid-cols-2 gap-6 mt-6">
                    <div className="flex flex-col w-full">
                      <label className="font-semibold text-[18px]">Search</label>
                      <input
                        type="text"
                        placeholder="Search transactions.."
                        className="bg-gray-300 px-3 rounded-lg h-10 w-full"
                      />
                    </div>

                    <div className="flex flex-col w-full">
                      <label className="font-semibold text-[18px]">Filter by Type</label>
                      <select className="bg-gray-300 w-full font-semibold h-10 rounded-lg px-3">
                        <option value="All">All</option>
                        <option value="Income">Income</option>
                        <option value="Expense">Expense</option>
                      </select>
                    </div>
                  </div>

                  {/* One Transaction */}
                  <div>
                    {expenses.map((expense, index) => (
                      <div className="w-full bg-gray-200 p-4 rounded-2xl flex justify-between mt-8">
                    <div className="flex gap-8">
                      <div className="bg-red-200 w-fit h-fit p-2 rounded-full">
                        <ForkKnifeCrossed className="text-red-600" />
                      </div>

                      <div className='flex flex-col gap-2'>
                        <div className="flex gap-6 items-center">
                          <h3 className="font-semibold">{expense.description}</h3>
                          <span className="w-fit bg-gray-300 py-1 px-4 rounded-2xl text-purple-700 font-semibold">
                            {expense.category}
                          </span>
                        </div>

                        <p className="font-semibold mt-1 text-gray-700">
                          {new Date(expense.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                        <p className="font-bold text-[14px] mt-1 ml-2">{expense.note}</p>

                        <div className="flex mt-1 items-center gap-2">
                          <Notebook className="text-[12px]" />
                          <p className="text-[12px] font-bold">{expense.tag}</p>
                        </div>
                      </div>
                    </div>

                    <div className='flex gap-4 items-start'>
                      <span className="text-red-400 font-semibold text-[20px]">{expense.type === "Income" ? `+${`$${expense.amount}`}`: `-${`$${expense.amount}`}`}</span>
                      <div className='flex flex-col gap-20'>
                        <span className='font-bold text-purple-600'>Edit</span>
                        <Trash className='text-red-400 cursor-pointer' onClick={() => handleDelete(expense._id)}/>
                      </div>
                    </div>
                  </div>
                    ))}
                  </div>
                </div>
              )}


              {/* ========== 3. ANALYTICS PAGE ========== */}
              {active === "Analytics" && (
                            <div className="w-full mt-10 grid grid-cols-2 gap-4">

                  {/* ---------- PIE CHART ---------- */}
                  <div className="rounded-2xl p-6 h-fit bg-white shadow-2xl">
                    <div className="flex items-center gap-2">
                      <h2 className="text-purple-600 font-semibold text-[18px]">Spending by Category</h2>
                    </div>

                    <div className='flex justify-center w-full'>
                      <PieChart width={400} height={250}>
                        <Pie
                          data={categoryData}
                          dataKey="total"
                          nameKey="category"
                          outerRadius={90}
                          label={({ name, category, value }) => `${category}`}
                          // label={({ category }) => category}   // <-- show category names
                        >
                          {categoryData.map((_, index) => (
                            <Cell
                              key={index}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>

                        {/* <Tooltip /> */}
                        {/* <Legend /> */}
                      </PieChart>

                      {/* <PieChart width={300} height={250}>
                      <Pie
                        data={categoryData}
                        dataKey="total"
                        nameKey="category"
                        outerRadius={120}
                        label
                      >
                        {categoryData.map((_, index) => (
                          <Cell key={index} fill={COLORS[index % COLORS.length]}/>
                        ))}
                      </Pie>
                    </PieChart> */}
                    </div>
                  </div>

                  {/* ---------- BAR CHART ---------- */}
                  <div className="rounded-2xl p-6 h-fit bg-white shadow-2xl">
                    <div className="flex items-center gap-2">
                      <h2 className="text-purple-600 font-semibold text-[18px]">Category Breakdown</h2>
                    </div>

                    <div className='flex justify-start'>
                      <BarChart width={350} height={250} data={categoryData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" width={400}/>
                      <YAxis />
                      <Tooltip />
                      {/* <Bar dataKey="total" /> */}
                      <Bar dataKey="amount">
                        {categoryTotals.map((_, index) => (
                          <Cell
                            key={index}
                            fill={COLORS[index % COLORS.length]} 
                          />
                        ))}
                      </Bar>
                    </BarChart>
                    </div>
                  </div>

                  {/* ---------- LINE CHART (WEEKLY TREND) ---------- */}
                  <div className="rounded-2xl p-4 h-fit bg-white shadow-2xl">
                    <div className="flex items-center gap-2">
                      <h2 className="text-purple-600 font-semibold text-[18px]">Weekly Trend</h2>
                    </div>

                    <LineChart width={350} height={250} data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="amount" stroke="#8884d8" />
                    </LineChart>
                  </div>

                  {/* ---------- TOP 5 EXPENSES ---------- */}
                  <div className="rounded-2xl p-4 h-fit bg-white shadow-2xl">
                    <div className="flex items-center gap-2">
                      <ArrowUpDown className='text-purple-600'/>
                      <h2 className="text-purple-600 font-semibold text-[18px]">Top 5 Expenses</h2>
                    </div>

                    <div className="mt-4 flex flex-col gap-8">
                      {top5.map((exp, i) => (
                        <div key={i} className='w-full flex justify-between items-center bg-gray-200 p-3 rounded-2xl'>
                          <div className='flex gap-3'>
                            <span className='rounded-[50%] p-2 bg-purple-600 text-white font-semibold w-10 h-10 text-center'>#1</span>
                            <div className='bg-red-200 rounded-[50%] p-3'>
                              <ForkKnifeCrossed className='text-red-400'/>
                            </div>
                            <div>
                              <h3 className='font-semibold text-[18px]'>{exp.description}</h3>
                              <span className='text-purple-600'>{exp.category}</span>
                            </div>
                          </div>
                          <span className={`${exp.type === "Income" ? "text-green-400": "text-red-600"} text-xl font-semibold`}>{exp.type === "Income" ? `+$${exp.amount}`: `-$${exp.amount}`}.00</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}
              
              {active === "Overview" && (
                <div className="absolute flex flex-col mt-10 w-full gap-10">
                  <div className='flex w-full gap-25'>
                  <div className="w-1/2 bg-white h-fit p-4 rounded-2xl shadow-2xl">
                  <h3 className="text-purple-700 text-xl">Add New Transaction</h3>

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="flex flex-col">
                      <label className="font-semibold">Type</label>
                      <select className="w-full bg-gray-100 p-2 rounded-lg mt-1" name='type' value={type} onChange={(e) => setType(e.target.value)}>
                        <option value="Income">Income</option>
                        <option value="Expense">Expense</option>
                      </select>
                    </div>

                    <div className="flex flex-col">
                      <label className="font-semibold">Amount($)</label>
                      <input type="number" placeholder="0.00"
                        className="w-full bg-gray-100 rounded-lg p-2 mt-1" value={amount} onChange={(e) => setAmount(e.target.value)}/>
                    </div>

                    <div className="flex flex-col">
                      <label className="font-semibold">Description</label>
                      <input type="text" placeholder="e.g., Grocery, Shopping, Salary, etc."
                        className="w-full bg-gray-100 rounded-lg p-2 mt-1" value={description} onChange={(e) => setDescription(e.target.value)}/>
                    </div>

                    <div className="flex flex-col">
                      <label className="font-semibold">Category</label>
                      <select className="w-full bg-gray-100 p-2 rounded-lg mt-1 " name='category' value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option className='text-gray-300' disabled>Select category</option>
                        <option>Food</option>
                        <option>Transport</option>
                        <option>Shopping</option>
                        <option>Bills</option>
                        <option>Entertainment</option>
                        <option>Health</option>
                        <option>Salary</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                    <div className='flex flex-col mt-2'>
                      <label htmlFor="">Date</label>
                      <input type="date" className="w-full border border-gray-300 rounded-lg p-2 mt-1" value={date} onChange={(e) => setDate(e.target.value)}/>
                    </div>
                    <div className='flex flex-col mt-2'>
                      <label htmlFor="">Tags (optional)</label>
                      <div className='flex gap-2'>
                        <input type="text" className="w-full bg-gray-100 rounded-lg p-2 mt-1" placeholder='Add a tag and press Enter' value={tag} onChange={(e) => setTag(e.target.value)}/>
                        <div className='px-2 border border-ray-300 rounded-lg flex justify-center items-center'>
                          <Copy />
                        </div>
                      </div>
                    </div>
                    <div className='flex flex-col mt-2'>
                      <label htmlFor="">Note (optional)</label>
                      <textarea type="date" className="w-full bg-gray-300 rounded-lg p-2 mt-1" placeholder='Add any additional notes...' value={note} onChange={(e) => setNote(e.target.value)}/>
                    </div>

                    <button className='p-3 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-lg font-semibold mt-5 cursor-pointer hover:p-4' onClick={handleSubmit}>Add Transaction</button>
                </div>

                <div className="w-1/3 bg-white h-fit p-4 rounded-2xl shadow-2xl">
                  <div className="flex justify-between p-4">
                    <div className='flex gap-2'>
                      <TrendingUp className='text-purple-800'/>
                      <h3 className='text-purple-600 font-semibold'>Monthly Budget</h3>
                    </div>
                    <Settings className='cursor-pointer hover:text-red-700' onClick={() => setOpenSettings(true)}/>
                  </div>

                  {/* Show settings details */}

                  {openSettings && (
                    <div className='fixed inset-0 bg-black/50 flex items-center justify-center'>
                      <div className='bg-white p-6 rounded-lg shadow-lg w-1/3'>
                        <div className='flex justify-between'>
                          <h2 className='font-semibold mb-4'>Edit Monthly Budget</h2>
                          <X onClick={() => setOpenSettings(false)} className='cursor-pointer hover:animate-rotate hover:text-purple-600'/>
                        </div>

                        <div className='mt-2 flex flex-col gap-2'>
                          <div className=''>
                            <label htmlFor="" className='font-semibold text-[18px]'>Food</label>
                            <input value={food} onChange={(e) => setFood(e.target.value)} type="number" className='w-full bg-gray-200 rounded-lg h-8 px-3 mt-1'/>
                          </div>
                          <div className=''>
                            <label htmlFor="" className='font-semibold text-[18px]'>Transport</label>
                            <input value={transport} onChange={(e) => setTransport(e.target.value)} type="number" className='w-full bg-gray-200 rounded-lg h-8 px-3 mt-1'/>
                          </div>
                          <div className=''>
                            <label htmlFor="" className='font-semibold text-[18px]'>Shopping</label>
                            <input value={shopping} onChange={(e) => setShopping(e.target.value)} type="number" className='w-full bg-gray-200 rounded-lg h-8 px-3 mt-1'/>
                          </div>
                          <div className=''>
                            <label htmlFor="" className='font-semibold text-[18px]'>Bills</label>
                            <input value={bill} onChange={(e) => setBills(e.target.value)} type="number" className='w-full bg-gray-200 rounded-lg h-8 px-3 mt-1'/>
                          </div>
                          <div className=''>
                            <label htmlFor="" className='font-semibold text-[18px]'>Entertainment</label>
                            <input value={entertainment} onChange={(e) => setEntertainment(e.target.value)} type="number" className='w-full bg-gray-200 rounded-lg h-8 px-3 mt-1'/>
                          </div>
                          <div className=''>
                            <label htmlFor="" className='font-semibold text-[18px]'>Health</label>
                            <input value={health} onChange={(e) => setHealth(e.target.value)} type="number" className='w-full bg-gray-200 rounded-lg h-8 px-3 mt-1'/>
                          </div>
                        </div>

                        <div className='flex mt-8 gap-2'>
                          <button onClick={handleSaveBudget} className='bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-2xl py-2 px-6 w-1/2 cursor-pointer'>Save Budget</button>
                          <button className='border rounded-2xl py-2 px-6 w-1/2 cursor-pointer'>Reset to Default</button>
                        </div>
                      </div>
                    </div>
                  )}

                  {categories.map((category, index) => (
                    <div key={index} className='mt-8'>
                      <div className='flex w-full justify-between'>
                        <h3 className='font-semibold'>{category}</h3>
                        <span className='font-semibold'>$0 / 500</span>
                      </div>
                      <div className='absolut bg-gray-300 h-3 w-full rounded-2xl mt-2'></div>
                    </div>
                  ))}
                  {/* {budgets.map((b, index) => {
  const spent = b.spent || 0;   // if spent is missing, default to 0
  const budget = b.budget || 500;  // if budget is missing, default to 500
  const progress = budget > 0 ? (spent / budget) * 100 : 0; // calculate %

  return (
    <div key={index} className='mt-8'>
      <div className='flex w-full justify-between'>
        <h3 className='font-semibold'>{b.category}</h3>
        <span className='font-semibold'>
          ${spent} / ${budget}
        </span>
      </div>

      <div className='bg-gray-300 h-3 w-full rounded-2xl mt-2'>
        <div
          className='h-3 bg-green-500 rounded-2xl'
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
})} */}



                </div>
      </div>
      <div className='flex justify-between'>
        <div className="w-1/2 bg-white h-fit p-4 rounded-2xl">
            <h3 className="text-purple-700 text-xl">Recent Transaction</h3>
            <div className='mt-2 flex flex-col gap-3'>
              {Array.isArray(expenses) && expenses.slice(0, 3).map((expense, index) => (
                <div className='w-full bg-gray-100 p-4 rounded-2xl flex justify-between hover:shadow-lg hover:z-50 hover:bg-gray-200' key={index}>
                <div className='flex gap-4'>
                    <div className='bg-red-200 w-fit h-fit p-2 rounded-[50%]'>
                      {expense.category === "Food" && <ForkKnifeCrossed className='text-red-600'/>}
                      {expense.category === "Transport" && <Car className='text-blue-600'/>}
                    </div>
                    <div>
                      <div className='flex gap-1 items-center'>
                        <h3 className='font-semibold'>{expense.description}</h3>
                        <span className='w-fit bg-gray-400 py-1 px-4 rounded-2xl text-purple-700 font-semibold'>{expense.category}</span>
                      </div>
                      <p className='font-semibold mt-1 text-gray-700'>
                        {new Date(expense.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>

                      {/* <p className='font-semibold mt-1 text-gray-700'>{expense.date}</p> */}
                      <p className='font-bold text-[14px] mt-1 ml-2'>{expense.note}</p>
                      <div className='flex mt-1 items-center'>
                        <Notebook className='text-[12px]'/>
                        <p className='text-[12px] font-bold font-italic'>{expense.tag}</p>
                      </div>
                    </div>
                </div>
                <span className='text-red-600 font-semibold text-xl'>{expense.type === "Income" ? `+${`$${expense.amount}`}`: `-${`$${expense.amount}`}`}</span>
              </div>
              ))}

              <a role='button' className='text-center mt-2 cursor-pointer text-purple-600 hover:text-purple-400' onClick={(e) => {e.preventDefault(); setActive("Transaction")}}>show all transactions</a>
            </div>            
          </div>

          <div></div>
      </div>
      </div>
        )}
      </div>

      <ToastContainer 
      position="top-right"
      autoClose={3000} 
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
    />
    </div>
  )
}

export default App
