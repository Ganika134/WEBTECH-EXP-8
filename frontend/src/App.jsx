import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    amount: "",
    status: "Pending",
  });

  const [loans, setLoans] = useState([]);

  // Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit loan
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/loans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    setLoans([...loans, data]);
    setFormData({ name: "", email: "", amount: "", status: "Pending" });
  };

  // Fetch all loans
  const fetchLoans = async () => {
    const res = await fetch("http://localhost:5000/api/loans");
    const data = await res.json();
    setLoans(data);
  };

  // Delete a loan
  const deleteLoan = async (id) => {
    await fetch(`http://localhost:5000/api/loans/${id}`, { method: "DELETE" });
    setLoans(loans.filter((loan) => loan._id !== id));
  };

  return (
    <div className="app-container">
      <h1>💰 Loan Application & Approval System</h1>

      <form onSubmit={handleSubmit} className="loan-form">
        <input
          type="text"
          name="name"
          placeholder="Applicant Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Applicant Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="amount"
          placeholder="Loan Amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />
        <button type="submit">Submit Loan</button>
      </form>

      <button onClick={fetchLoans} className="fetch-btn">
        View All Applications
      </button>

      <div className="loan-list">
        {loans.map((loan) => (
          <div key={loan._id} className="loan-card">
            <p><b>Name:</b> {loan.name}</p>
            <p><b>Email:</b> {loan.email}</p>
            <p><b>Amount:</b> ₹{loan.amount}</p>
            <p><b>Status:</b> {loan.status}</p>
            <button onClick={() => deleteLoan(loan._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
