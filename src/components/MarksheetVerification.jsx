
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { demoRecords } from "../data/demoRecords";
import "./MarksheetVerification.css";

function MarksheetVerification({
  title = "Marksheet Verification",
  includeDob = false
}) {
  const navigate = useNavigate();
  const [scheme, setScheme] = useState("CTS");
  const [prn, setPrn] = useState("");
  const [dob, setDob] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!prn.trim()) {
      setError("Please enter your PRN Number.");
      return;
    }

    if (includeDob && !dob) {
      setError("Please select your Date of Birth.");
      return;
    }

    const validRecord = demoRecords.find(
      (record) =>
        record.scheme === scheme &&
        record.prn.toLowerCase() === prn.trim().toLowerCase()
    );

    if (validRecord) {
  const params = new URLSearchParams({
    prnnumber: validRecord.prn,
    scheme: validRecord.scheme
  });

  navigate(
    includeDob
      ? `/download-marksheet-listing?${params.toString()}`
      : `/marksheet-listing?${params.toString()}`
   );
    } else {
      setError("Invalid PRN Number. Please check your details.");
    }
  };

  return (
    <div className="marksheet-page">
      <div className="marksheet-card">

        <div className="marksheet-heading">
          {title}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="marksheet-form">

            <div className="marksheet-field">
              <label htmlFor="marksheet-scheme">Scheme Type</label>

              <select
                id="marksheet-scheme"
                value={scheme}
                onChange={(e) => setScheme(e.target.value)}
              >
                <option value="CTS">CTS</option>
                <option value="CITL">CITL</option>
                <option value="RPL">RPL</option>
                <option value="DST Before 2019">
                  DST Before 2019
                </option>
              </select>
            </div>

            <div className="marksheet-field">
              <label htmlFor="marksheet-prn">PRN Number</label>

              <input
                id="marksheet-prn"
                type="text"
                placeholder="Enter PRN Number"
                value={prn}
                onChange={(e) => setPrn(e.target.value)}
              />
            </div>

            {includeDob && (
              <div className="marksheet-field">
                <label htmlFor="marksheet-dob">DOB</label>

                <input
                  id="marksheet-dob"
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>
            )}

            {error && (
              <p className="marksheet-error">{error}</p>
            )}

            {success && (
              <p className="marksheet-success">{success}</p>
            )}

            <div className="marksheet-button">
              <button type="submit">
                VIEW DETAILS
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}

export default MarksheetVerification;
