import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { demoRecords, marksheetsByYear } from "../data/demoRecords";
import TraineeDetailsLayout from "./TraineeDetailsLayout";

function LegacyMarksheetDetails() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const prnNumber = searchParams.get("prnnumber") || "";
  const scheme = searchParams.get("scheme") || "CTS";
  const year = searchParams.get("year") || "1";

  const record = demoRecords.find(
    (item) =>
      item.scheme === scheme &&
      item.prn.toLowerCase() === prnNumber.trim().toLowerCase()
  );

  const yearMarksheet =
    record?.marksheetsByYear?.[year] ||
    marksheetsByYear[year] ||
    marksheetsByYear["1"];
  const papers = yearMarksheet.papers;

  const leftFields = record
    ? [
        { label: "Roll No", value: record.prn },
        { label: "Father Name", value: record.fatherName },
        { label: "Trade Name", value: record.tradeName },
        { label: "Date of Birth", value: record.dob },
        { label: "ITI Name", value: `${record.itiCode}-${record.itiName}` },
        { label: "Unit", value: record.unit }
      ]
    : [];

  const rightFields = record
    ? [
        { label: "Name", value: record.traineeName },
        { label: "Trade Code", value: record.tradeCode },
        { label: "Admission Year", value: record.admissionYear },
        { label: "ITI Code", value: record.itiCode },
        { label: "Shift", value: record.shift },
        { label: "Eligible to Reappear", value: record.eligibleToReappear || "No" }
      ]
    : [];

  const handleBack = () => {
    if (prnNumber) {
      const params = new URLSearchParams({
        prnnumber: prnNumber,
        scheme
      });
      navigate(`/marksheet-listing?${params.toString()}`);
      return;
    }
    navigate("/marksheet-verification");
  };

  return (
    <TraineeDetailsLayout
      onBack={handleBack}
      record={record}
      leftFields={leftFields}
      rightFields={rightFields}
      cardClassName="legacy-marksheet-card"
      emptyMessage="No marksheet details found. Please verify your PRN Number."
    >
      <div className="legacy-marks-wrapper">
        <table className="legacy-marks-table">
          <thead>
            <tr>
              <th>Paper</th>
              <th>Paper Max. Marks</th>
              <th>Paper Min. Marks</th>
              <th>Total Marks Secured</th>
              <th>Subject</th>
              <th>Subject Max. Marks</th>
              <th>Subject Min. Marks</th>
              <th>Marks Secured</th>
            </tr>
          </thead>

          <tbody>
            {papers.map((paperGroup) => (
              <React.Fragment key={paperGroup.paper}>
                {paperGroup.subjects.map((subject, idx) => (
                  <tr key={`${paperGroup.paper}-${subject.name}-${idx}`}>
                    <td>{idx === 0 ? paperGroup.paper : ""}</td>
                    <td>{idx === 0 ? paperGroup.paperMax : ""}</td>
                    <td>{idx === 0 ? paperGroup.paperMin : ""}</td>
                    <td>{idx === 0 ? paperGroup.paperSecured : ""}</td>
                    <td>{subject.name}</td>
                    <td>{subject.max}</td>
                    <td>{subject.min}</td>
                    <td>{subject.secured}</td>
                  </tr>
                ))}
              </React.Fragment>
            ))}

            <tr className="legacy-marks-total">
              <td>Total</td>
              <td>{yearMarksheet.totalMax}</td>
              <td></td>
              <td>{yearMarksheet.totalSecured}</td>
              <td>Total</td>
              <td>{yearMarksheet.totalMax}</td>
              <td></td>
              <td>{yearMarksheet.totalSecured}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="legacy-result-footer">
        <span>
          <strong>RESULT DATE :</strong> {yearMarksheet.resultDate}
        </span>
        <span>
          <strong>RESULT :</strong> {record?.status}
        </span>
      </div>
    </TraineeDetailsLayout>
  );
}

export default LegacyMarksheetDetails;
