import { useContext } from "react";
import { ReportContext } from "../context/ReportContext";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function TcsHistory() {
  const { tcsReports, clearReports } = useContext(ReportContext);

  const handleExportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(tcsReports);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "TCSReports");
    XLSX.writeFile(wb, "TCSHistory.xlsx");
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    const columns = ["Invoice", "Product Name", "Amount", "Country", "GST", "Total", "Month", "Date"];
    const body = tcsReports.map(r => [r.invoice, r.name, r.amount, r.country, r.gst, r.total, r.month, r.date]);
    doc.text("TCS Report History", 14, 15);
    autoTable(doc, { head: [columns], body, startY: 20 });
    doc.save("TCSHistory.pdf");
  };

  return (
    <div className="container py-5">
      <h2>TCS History</h2>
      <div className="mb-3">
        <button className="btn btn-success me-2" onClick={handleExportExcel}>Download Excel</button>
        <button className="btn btn-danger me-2" onClick={handleExportPDF}>Download PDF</button>
        <button className="btn btn-warning" onClick={() => clearReports("tcs")}>Clear History</button>
      </div>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Invoice</th>
            <th>Product</th>
            <th>Amount</th>
            <th>Country</th>
            <th>GST</th>
            <th>Total</th>
            <th>Month</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {tcsReports.length > 0 ? tcsReports.map((r,i) => (
            <tr key={i}>
              <td>{r.invoice}</td>
              <td>{r.name}</td>
              <td>{r.amount}</td>
              <td>{r.country}</td>
              <td>{r.gst}</td>
              <td>{r.total}</td>
              <td>{r.month}</td>
              <td>{r.date}</td>
            </tr>
          )) : <tr><td colSpan="8" className="text-center">No reports</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

export default TcsHistory;
