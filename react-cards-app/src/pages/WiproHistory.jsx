import { useContext } from "react";
import { ReportContext } from "../context/ReportContext";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function WiproHistory() {
  const { wiproReports, clearReports } = useContext(ReportContext);
  const navigate = useNavigate();

  // Excel Export
  const handleExportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(wiproReports);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "WiproReports");
    XLSX.writeFile(workbook, "WiproHistory.xlsx");
  };

  // PDF Export
  const handleExportPDF = () => {
    const doc = new jsPDF();
    const columns = ["Invoice","Product Name","Amount","Country","GST","Total","Month","Date"];
    const body = wiproReports.map(r => [r.invoice,r.name,r.amount,r.country,r.gst,r.total,r.month,r.date]);
    doc.text("Wipro Report History", 14, 15);
    autoTable(doc, { head: [columns], body, startY: 20 });
    doc.save("WiproHistory.pdf");
  };

  // Clear history
  const handleClearHistory = async () => {
    if(window.confirm("Are you sure you want to clear Wipro history?")) {
      await clearReports("wipro"); // remove from backend/context
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-white">Wipro Report History</h2>

      <div className="mb-3">
        <button className="btn btn-success me-2" onClick={handleExportExcel}>Download Excel</button>
        <button className="btn btn-danger me-2" onClick={handleExportPDF}>Download PDF</button>
        <button className="btn btn-warning" onClick={handleClearHistory}>Clear History</button>
      </div>

      <div className="table-responsive mb-3">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Invoice</th>
              <th>Product Name</th>
              <th>Amount</th>
              <th>Country</th>
              <th>GST</th>
              <th>Total</th>
              <th>Month</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {wiproReports.length > 0 ? wiproReports.map((r, idx) => (
              <tr key={idx}>
                <td>{r.invoice}</td>
                <td>{r.name}</td>
                <td>{r.amount}</td>
                <td>{r.country}</td>
                <td>{r.gst}</td>
                <td>{r.total}</td>
                <td>{r.month}</td>
                <td>{r.date}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="8" className="text-center">No reports available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <button className="btn btn-primary" onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}

export default WiproHistory;
