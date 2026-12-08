import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { demoRecords } from "../data/demoRecords";
import "./MarksheetVerification.css";

function DownloadCertificateListing() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [menuOpen, setMenuOpen] = useState(false);

  const scheme = searchParams.get("scheme_type") || "CTS";
  const prnNumber = searchParams.get("prnnumber") || "";
  const customTraineeName = searchParams.get("traineename") || "";

  const matchedRecord = demoRecords.find(
    (record) =>
      record.scheme === scheme &&
      record.prn.toLowerCase() === prnNumber.trim().toLowerCase()
  );

  const traineeDisplayName =
    customTraineeName || matchedRecord?.traineeName || "";

  return (
    <div className="marksheet-page">
      <div className="marksheet-card">
        <div className="marksheet-heading marksheet-listing-header">
          <span>View Certificate Listing</span>

          <button
            type="button"
            className="listing-back-btn"
            onClick={() => navigate("/download-certificate")}
          >
            ← BACK
          </button>
        </div>

        <div className="listing-table-wrapper">
          {matchedRecord ? (
            <table className="listing-table">
              <thead>
                <tr>
                  <th>Exam Type</th>
                  <th>Admission Year</th>
                  <th>Academic Year</th>
                  <th>PRN Number</th>
                  <th>Trainee Name</th>
                  <th>Institute Code</th>
                  <th>Institute Name</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>{matchedRecord.examType}</td>
                  <td>{matchedRecord.admissionYear}</td>
                  <td>N/A</td>
                  <td>{matchedRecord.prn}</td>
                  <td>{traineeDisplayName}</td>
                  <td>{matchedRecord.itiCode}</td>
                  <td>{matchedRecord.itiName}</td>
                  <td>
                    <span className="status-badge">{matchedRecord.status}</span>
                  </td>
                  <td className="action-cell">
                    <div
                      className={`action-menu-wrapper${menuOpen ? " is-open" : ""}`}
                      onMouseLeave={() => setMenuOpen(false)}
                    >
                      <button
                        type="button"
                        className="action-dots-btn"
                        title="Click to take multiple options"
                        aria-label="Certificate actions"
                        onClick={() => setMenuOpen((prev) => !prev)}
                      >
                        ⋯
                      </button>

                      <div className="action-dropdown">
                        <a
                          href={matchedRecord.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="action-dropdown-item"
                          onClick={() => setMenuOpen(false)}
                        >
                          Download Certificate
                        </a>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          ) : (
            <div className="listing-empty">
              No certificate records found. Please verify your details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DownloadCertificateListing;
