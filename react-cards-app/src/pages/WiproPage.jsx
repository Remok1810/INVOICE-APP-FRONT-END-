import { useContext, useState } from "react";
import { ReportContext } from "../context/ReportContext";
import { useNavigate } from "react-router-dom";

function WiproPage() {
  const { addReport } = useContext(ReportContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    invoice: "",
    name: "",
    amount: "",
    country: "",
    gst: "",
    total: "",
    month: new Date().toLocaleString("default", { month: "long" }),
    date: new Date().toLocaleDateString(),
    type: "wipro", // important to identify in total report
  });

  const gstRates = { India: 0.18, USA: 0.07, UK: 0.2, Canada: 0.13, Germany: 0.19 };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...form, [name]: value };

    if (name === "amount" || name === "country") {
      const amount = parseFloat(updatedForm.amount) || 0;
      const gstRate = gstRates[updatedForm.country] || 0;
      const gst = (amount * gstRate).toFixed(2);
      const total = (amount + parseFloat(gst)).toFixed(2);
      updatedForm.gst = gst;
      updatedForm.total = total;
    }

    setForm(updatedForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addReport(form); // send to backend/context
    setForm({
      invoice: "",
      name: "",
      amount: "",
      country: "",
      gst: "",
      total: "",
      month: new Date().toLocaleString("default", { month: "long" }),
      date: new Date().toLocaleDateString(),
      type: "wipro",
    });
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-white">Wipro Report</h2>

      <form onSubmit={handleSubmit} className="mb-4">
        <input
          className="form-control mb-2"
          name="invoice"
          placeholder="Invoice"
          value={form.invoice}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-2"
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-2"
          name="amount"
          placeholder="Amount"
          type="number"
          value={form.amount}
          onChange={handleChange}
          required
        />
        <select
          className="form-control mb-2"
          name="country"
          value={form.country}
          onChange={handleChange}
          required
        >
          <option value="">Select Country</option>
          {Object.keys(gstRates).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input className="form-control mb-2" name="gst" placeholder="GST" value={form.gst} readOnly />
        <input className="form-control mb-2" name="total" placeholder="Total" value={form.total} readOnly />
        <button className="btn btn-primary me-2">Submit Report</button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate("/wipro-history")}>
          View History
        </button>
      </form>

      <button className="btn btn-dark mt-2" onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  );
}

export default WiproPage;
