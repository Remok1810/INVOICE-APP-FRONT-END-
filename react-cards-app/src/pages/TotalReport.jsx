import { useContext, useState } from "react";
import { ReportContext } from "../context/ReportContext";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function TotalReport() {
  const { wiproReports, tcsReports, clearReports } = useContext(ReportContext);
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toLocaleString("default", { month: "long" })
  );

  const filteredWipro = wiproReports.filter(r => r.month === selectedMonth);
  const filteredTCS = tcsReports.filter(r => r.month === selectedMonth);

  const calcTotals = reports => ({
    exclusive: Math.round(reports.reduce((sum, r) => sum + parseFloat(r.amount || 0), 0)),
    gst: Math.round(reports.reduce((sum, r) => sum + parseFloat(r.gst || 0), 0)),
    inclusive: Math.round(reports.reduce((sum, r) => sum + parseFloat(r.total || 0), 0))
  });

  const wiproTotals = calcTotals(filteredWipro);
  const tcsTotals = calcTotals(filteredTCS);

  const grandTotals = {
    exclusive: wiproTotals.exclusive + tcsTotals.exclusive,
    gst: wiproTotals.gst + tcsTotals.gst,
    inclusive: wiproTotals.inclusive + tcsTotals.inclusive
  };

  const handleExportExcel = () => {
    const wsData = [
      ["Wipro Reports"],
      ["Invoice","Product","Amount","GST","Total","Country","Date"],
      ...filteredWipro.map(r => [r.invoice,r.name,r.amount,r.gst,r.total,r.country,r.date]),
      [],
      ["TCS Reports"],
      ["Invoice","Product","Amount","GST","Total","Country","Date"],
      ...filteredTCS.map(r => [r.invoice,r.name,r.amount,r.gst,r.total,r.country,r.date])
    ];
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "TotalReport");
    XLSX.writeFile(wb, "TotalReport.xlsx");
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.text(`Total Report - ${selectedMonth}`, 14, 15);

    autoTable(doc, { startY: 20, head: [["Wipro Reports"]], body: [] });
    autoTable(doc, {
      startY: 25,
      head: [["Invoice","Product","Amount","GST","Total","Country","Date"]],
      body: filteredWipro.map(r => [r.invoice,r.name,r.amount,r.gst,r.total,r.country,r.date])
    });

    autoTable(doc, { startY: doc.lastAutoTable.finalY + 10, head: [["TCS Reports"]], body: [] });
    autoTable(doc, {
      startY: doc.lastAutoTable.finalY + 5,
      head: [["Invoice","Product","Amount","GST","Total","Country","Date"]],
      body: filteredTCS.map(r => [r.invoice,r.name,r.amount,r.gst,r.total,r.country,r.date])
    });

    doc.save("TotalReport.pdf");
  };

  const handleClearAll = async () => {
    if(window.confirm("Clear all Wipro and TCS history?")){
      await clearReports("wipro");
      await clearReports("tcs");
    }
  };

  return (
    <div className="container py-5 text-white">
      <h2 className="mb-4">Total Report - {selectedMonth}</h2>

      <div className="mb-3">
        <select className="form-select w-25 mb-3" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
          {["January","February","March","April","May","June","July","August","September","October","November","December"].map(m => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <button className="btn btn-success me-2" onClick={handleExportExcel}>Download Excel</button>
        <button className="btn btn-danger me-2" onClick={handleExportPDF}>Download PDF</button>
        <button className="btn btn-warning" onClick={handleClearAll}>Clear All History</button>
      </div>

      <h4>Wipro Totals</h4>
      <p>Exclusive: {wiproTotals.exclusive} | GST: {wiproTotals.gst} | Inclusive: {wiproTotals.inclusive}</p>

      <h4>TCS Totals</h4>
      <p>Exclusive: {tcsTotals.exclusive} | GST: {tcsTotals.gst} | Inclusive: {tcsTotals.inclusive}</p>

      <h3>Grand Total</h3>
      <p>Exclusive: {grandTotals.exclusive} | GST: {grandTotals.gst} | Inclusive: {grandTotals.inclusive}</p>
    </div>
  );
}

export default TotalReport;
