import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ReportContext } from "../context/ReportContext";

function ReportPage() {
  const navigate = useNavigate();
  const { wiproReports, tcsReports } = useContext(ReportContext);

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">All Reports</h2>
      <div className="row">
        {/* Wipro Reports */}
        <div className="col-md-6 mb-4">
          <div className="card p-3 shadow-sm">
            <h4>📂 Wipro Reports</h4>
            {wiproReports.length === 0 ? (
              <p>No Wipro reports yet.</p>
            ) : (
              wiproReports.map((r, i) => (
                <div key={i} className="border-bottom mb-2 pb-2">
                  <p><strong>Date:</strong> {formatDate(r.month)}</p>
                  <p><strong>Serial:</strong> {r.serial}</p>
                  <p><strong>Product:</strong> {r.name}</p>
                  <p><strong>Country:</strong> {r.country}</p>
                  <p><strong>Amount:</strong> {r.amount}</p>
                  <p><strong>GST:</strong> {r.gst}</p>
                  <p><strong>Total:</strong> {r.total}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* TCS Reports */}
        <div className="col-md-6 mb-4">
          <div className="card p-3 shadow-sm">
            <h4>📂 TCS Reports</h4>
            {tcsReports.length === 0 ? (
              <p>No TCS reports yet.</p>
            ) : (
              tcsReports.map((r, i) => (
                <div key={i} className="border-bottom mb-2 pb-2">
                  <p><strong>Date:</strong> {formatDate(r.month)}</p>
                  <p><strong>Serial:</strong> {r.serial}</p>
                  <p><strong>Product:</strong> {r.name}</p>
                  <p><strong>Country:</strong> {r.country}</p>
                  <p><strong>Amount:</strong> {r.amount}</p>
                  <p><strong>GST:</strong> {r.gst}</p>
                  <p><strong>Total:</strong> {r.total}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}

export default ReportPage;
