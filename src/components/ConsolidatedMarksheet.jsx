import { useNavigate, useSearchParams } from "react-router-dom";
import { consolidatedMarksheetData, demoRecords } from "../data/demoRecords";
import TraineeDetailsLayout from "./TraineeDetailsLayout";

function ConsolidatedMarksheet() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const prnNumber = searchParams.get("prnnumber") || "";
  const scheme = searchParams.get("scheme") || "CTS";

  const record = demoRecords.find(
    (item) =>
      item.scheme === scheme &&
      item.prn.toLowerCase() === prnNumber.trim().toLowerCase()
  );

  const leftFields = record
    ? [
        { label: "Roll No", value: record.prn },
        { label: "Father Name", value: record.fatherName },
        { label: "Trade Name", value: record.tradeName },
        { label: "Date of Birth", value: record.dob },
        { label: "ITI Name", value: record.itiName },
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
        {
          label: "Examination Center Address",
          value: record.examCenterAddress === "--" ? "-" : record.examCenterAddress
        }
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

  const { rows, totals, resultDate } = consolidatedMarksheetData;

  return (
    <TraineeDetailsLayout
      onBack={handleBack}
      record={record}
      leftFields={leftFields}
      rightFields={rightFields}
      cardClassName="legacy-marksheet-card"
      emptyMessage="No consolidated marksheet details found. Please verify your PRN Number."
    >
      <div className="legacy-marks-wrapper">
        <table className="legacy-marks-table consolidated-marks-table">
          <thead>
            <tr>
              <th>S. No.</th>
              <th>Semester</th>
              <th>Paper-I Max. Marks</th>
              <th>Paper-I Marks Secured</th>
              <th>Paper-II Max. Marks</th>
              <th>Paper-II Marks Secured</th>
              <th>Paper-III Max. Marks</th>
              <th>Paper-III Marks Secured</th>
              <th>Practical Max. Marks</th>
              <th>Practical Marks Secured</th>
              <th>Total Max. Marks</th>
              <th>Total Marks Secured</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.sno}>
                <td>{row.sno}</td>
                <td>{row.semester}</td>
                <td>{row.paper1Max}</td>
                <td>{row.paper1Secured}</td>
                <td>{row.paper2Max}</td>
                <td>{row.paper2Secured}</td>
                <td>{row.paper3Max}</td>
                <td>{row.paper3Secured}</td>
                <td>{row.practicalMax}</td>
                <td>{row.practicalSecured}</td>
                <td>{row.totalMax}</td>
                <td>{row.totalSecured}</td>
              </tr>
            ))}

            <tr className="legacy-marks-total">
              <td></td>
              <td>Total</td>
              <td>{totals.paper1Max}</td>
              <td>{totals.paper1Secured}</td>
              <td>{totals.paper2Max}</td>
              <td>{totals.paper2Secured}</td>
              <td>{totals.paper3Max}</td>
              <td>{totals.paper3Secured}</td>
              <td>{totals.practicalMax}</td>
              <td>{totals.practicalSecured}</td>
              <td>{totals.totalMax}</td>
              <td>{totals.totalSecured}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="legacy-result-footer">
        <span>
          <strong>RESULT DATE :</strong> {resultDate}
        </span>
        <span>
          <strong>RESULT :</strong> {record?.status}
        </span>
      </div>
    </TraineeDetailsLayout>
  );
}

export default ConsolidatedMarksheet;
