import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

export const exportToExcel = (data, sheetName, fileName) => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

export const exportToPDF = (data, columns, fileName) => {
  const doc = new jsPDF();
  const head = [columns];
  const body = data.map((row) => columns.map((col) => row[col]));
  doc.autoTable({ head, body });
  doc.save(`${fileName}.pdf`);
};
