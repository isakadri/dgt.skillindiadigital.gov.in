import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { demoRecords } from "../data/demoRecords";
import "./MarksheetVerification.css";

function DownloadCertificate() {
  const navigate = useNavigate();
  const [scheme, setScheme] = useState("CTS");
  const [admissionCategory, setAdmissionCategory] = useState("offline-legacy");
  const [traineeName, setTraineeName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [prn, setPrn] = useState("");
  const [dob, setDob] = useState("");
  const [error, setError] = useState("");

  const handleCategoryChange = (category) => {
    setAdmissionCategory(category);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    if (admissionCategory === "offline-legacy") {
      if (!traineeName.trim()) {
        setError("Please enter Trainee Name.");
        return;
      }

      if (!fatherName.trim()) {
        setError("Please enter Trainee Father's Name.");
        return;
      }

      if (!dob) {
        setError("Please select Trainee Date of Birth.");
        return;
      }

      const matchedLegacy =
        demoRecords.find(
          (record) =>
            record.scheme === scheme &&
            record.traineeName.toLowerCase() === traineeName.trim().toLowerCase()
        ) || demoRecords.find((record) => record.scheme === scheme) || demoRecords[0];

      const params = new URLSearchParams({
        scheme_type: scheme,
        is_search_by_certificateno: "false",
        prnnumber: matchedLegacy.prn,
        traineename: traineeName.trim().toUpperCase()
      });
      navigate(`/download-certificate-listing?${params.toString()}`);
      return;
    }

    if (!prn.trim()) {
      setError("Please enter your PRN Number.");
      return;
    }

    if (!dob) {
      setError("Please select Trainee Date of Birth.");
      return;
    }

    const validRecord = demoRecords.find(
      (record) =>
        record.scheme === scheme &&
        record.prn.toLowerCase() === prn.trim().toLowerCase()
    );

    if (validRecord) {
      const params = new URLSearchParams({
        scheme_type: validRecord.scheme,
        is_search_by_certificateno: "false",
        prnnumber: validRecord.prn
      });
      navigate(`/download-certificate-listing?${params.toString()}`);
    } else {
      setError("Invalid PRN Number. Please check your details.");
    }
  };

  return (
    <div className="marksheet-page">
      <div className="marksheet-card">
        <div className="marksheet-heading">
          Download Certificate
        </div>

        <form onSubmit={handleSubmit}>
          <div className="marksheet-form">
            <div className="marksheet-field">
              <label htmlFor="cert-scheme">Scheme Type</label>

              <select
                id="cert-scheme"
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

            <div className="admission-category">
              <span className="admission-category-label">
                Select Admission Category
              </span>

              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="admissionCategory"
                    value="offline-legacy"
                    checked={admissionCategory === "offline-legacy"}
                    onChange={() => handleCategoryChange("offline-legacy")}
                  />
                  Offline Legacy (Before 2014)
                </label>

                <label className="radio-option">
                  <input
                    type="radio"
                    name="admissionCategory"
                    value="2014-onwards"
                    checked={admissionCategory === "2014-onwards"}
                    onChange={() => handleCategoryChange("2014-onwards")}
                  />
                  2014 Onwards
                </label>
              </div>
            </div>

            {admissionCategory === "offline-legacy" ? (
              <>
                <div className="marksheet-field">
                  <label htmlFor="cert-trainee-name">Trainee Name</label>

                  <input
                    id="cert-trainee-name"
                    type="text"
                    placeholder="Enter Trainee Name"
                    value={traineeName}
                    onChange={(e) => setTraineeName(e.target.value)}
                  />
                </div>

                <div className="marksheet-field">
                  <label htmlFor="cert-father-name">
                    Trainee Father&apos;s Name
                  </label>

                  <input
                    id="cert-father-name"
                    type="text"
                    placeholder="Enter Trainee Father's Name"
                    value={fatherName}
                    onChange={(e) => setFatherName(e.target.value)}
                  />
                </div>
              </>
            ) : (
              <div className="marksheet-field">
                <label htmlFor="cert-prn">PRN Number</label>

                <input
                  id="cert-prn"
                  type="text"
                  placeholder="Enter PRN Number"
                  value={prn}
                  onChange={(e) => setPrn(e.target.value)}
                />
              </div>
            )}

            <div className="marksheet-field">
              <label htmlFor="cert-dob">Trainee Date of Birth</label>

              <input
                id="cert-dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </div>

            {error && (
              <p className="marksheet-error">{error}</p>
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

export default DownloadCertificate;
