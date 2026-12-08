import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { demoRecords } from "../data/demoRecords";
import "./MarksheetVerification.css";

function DownloadMarksheetListing() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [openRow, setOpenRow] = useState(null);

  const prnNumber = searchParams.get("prnnumber") || "";
  const scheme = searchParams.get("scheme") || "CTS";

  const matchedRecord = demoRecords.find(
    (record) =>
      record.scheme === scheme &&
      record.prn.toLowerCase() === prnNumber.trim().toLowerCase()
  );

  const rows = matchedRecord
    ? matchedRecord.academicYears.map((year) => ({
        academicYear: year,
        examType: matchedRecord.examType,
        admissionYear: matchedRecord.admissionYear,
        prn: matchedRecord.prn,
        traineeName: matchedRecord.traineeName,
        itiCode: matchedRecord.itiCode,
        itiName: matchedRecord.itiName,
        status: matchedRecord.status
      }))
    : [];

  return (
    <div className="marksheet-page">
      <div className="marksheet-card">
        <div className="marksheet-heading marksheet-listing-header">
          <span>View Marksheet Listing</span>

          <button
            type="button"
            className="listing-back-btn"
            onClick={() => navigate("/download-marksheet")}
          >
            ← BACK
          </button>
        </div>

        <div className="listing-table-wrapper">
          {rows.length > 0 ? (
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
                {rows.map((row) => (
                  <tr key={row.academicYear}>
                    <td>{row.examType}</td>
                    <td>{row.admissionYear}</td>
                    <td>{row.academicYear}</td>
                    <td>{row.prn}</td>
                    <td>{row.traineeName}</td>
                    <td>{row.itiCode}</td>
                    <td>{row.itiName}</td>
                    <td>
                      <span className="status-badge">{row.status}</span>
                    </td>
                    <td className="action-cell">
                      <div
                        className={`action-menu-wrapper${
                          openRow === row.academicYear ? " is-open" : ""
                        }`}
                        onMouseLeave={() => setOpenRow(null)}
                      >
                        <button
                          type="button"
                          className="action-dots-btn"
                          title="Click to take multiple options"
                          aria-label={`Actions for Academic Year ${row.academicYear}`}
                          onClick={() =>
                            setOpenRow(
                              openRow === row.academicYear ? null : row.academicYear
                            )
                          }
                        >
                          ⋯
                        </button>

                        <div className="action-dropdown">
                          {row.academicYear === 4 && (
                            <a
                              href={`/marksheets/${encodeURIComponent(row.prn)}_consolidated_marksheet.pdf`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="action-dropdown-item"
                              onClick={() => setOpenRow(null)}
                            >
                              Download Consolidated Marksheet
                            </a>
                          )}

                          <a
                            href={`/marksheets/Marksheet_${encodeURIComponent(row.prn)}_${row.academicYear}.pdf`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="action-dropdown-item"
                            onClick={() => setOpenRow(null)}
                          >
                            Download Marksheet
                          </a>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="listing-empty">
              No marksheet records found. Please verify your PRN Number.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DownloadMarksheetListing;