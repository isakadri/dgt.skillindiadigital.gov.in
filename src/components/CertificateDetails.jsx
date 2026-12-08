import { useNavigate, useSearchParams } from "react-router-dom";
import { demoRecords } from "../data/demoRecords";
import TraineeDetailsLayout from "./TraineeDetailsLayout";

function CertificateDetails() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const scheme = searchParams.get("scheme_type") || "CTS";
  const prnNumber = searchParams.get("prnnumber") || "";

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
        { label: "Examination Center Address", value: record.examCenterAddress },
        { label: "Unit", value: record.unit },
        { label: "NSQF Level", value: record.nsqfLevel },
        { label: "Certified", value: record.certified }
      ]
    : [];

  const rightFields = record
    ? [
        { label: "Name", value: record.traineeName },
        { label: "Trade Code", value: record.tradeCode },
        { label: "Admission Year", value: record.admissionYear },
        { label: "ITI Code", value: record.itiCode },
        { label: "ITI Address", value: record.itiAddress },
        { label: "Shift", value: record.shift },
        { label: "Training Duration", value: record.trainingDuration },
        { label: "Credits", value: record.credits },
        { label: "Certificate issue date", value: record.certificateIssueDate }
      ]
    : [];

  return (
    <TraineeDetailsLayout
      onBack={() => navigate("/certificate-verification")}
      record={record}
      leftFields={leftFields}
      rightFields={rightFields}
      emptyMessage="No trainee certificate details found. Please verify your details."
    />
  );
}

export default CertificateDetails;
