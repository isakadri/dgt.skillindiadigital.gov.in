import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { demoRecords } from "../data/demoRecords";
import "./MarksheetVerification.css";

function CertificateVerification() {
  const navigate = useNavigate();
  const [scheme, setScheme] = useState("CTS");
  const [searchBy, setSearchBy] = useState("prn");
  const [searchValue, setSearchValue] = useState("");
  const [error, setError] = useState("");

  const isPrnSearch = searchBy === "prn";

  const handleSearchTypeChange = (type) => {
    setSearchBy(type);
    setSearchValue("");
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    const trimmed = searchValue.trim();

    if (!trimmed) {
      setError(
        isPrnSearch
          ? "Please enter your PRN Number."
          : "Please enter your Certificate No."
      );
      return;
    }

    const validRecord = demoRecords.find((record) =>
      record.scheme === scheme &&
      (isPrnSearch
        ? record.prn.toLowerCase() === trimmed.toLowerCase()
        : record.certificateNo.toLowerCase() === trimmed.toLowerCase())
    );

    if (validRecord) {
      const params = new URLSearchParams({
        scheme_type: validRecord.scheme,
        is_search_by_certificateno: String(!isPrnSearch),
        prnnumber: validRecord.prn
      });
      navigate(`/certificate-details?${params.toString()}`);
    } else {
      setError(
        isPrnSearch
          ? "Invalid PRN Number. Please check your details."
          : "Invalid Certificate No. Please check your details."
      );
    }
  };

  return (
    <div className="marksheet-page">
      <div className="marksheet-card">
        <div className="marksheet-heading">
          Certificate Verification
        </div>

        <form onSubmit={handleSubmit}>
          <div className="marksheet-form">
            <div className="marksheet-field">
              <label htmlFor="cert-verify-scheme">Scheme Type</label>

              <select
                id="cert-verify-scheme"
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
                Please Select
              </span>

              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="certificateSearchBy"
                    value="prn"
                    checked={isPrnSearch}
                    onChange={() => handleSearchTypeChange("prn")}
                  />
                  Search through PRN Number
                </label>

                <label className="radio-option">
                  <input
                    type="radio"
                    name="certificateSearchBy"
                    value="certificate"
                    checked={!isPrnSearch}
                    onChange={() => handleSearchTypeChange("certificate")}
                  />
                  Search through Certificate No
                </label>
              </div>
            </div>

            <div className="marksheet-field">
              <label htmlFor="cert-verify-input">
                {isPrnSearch ? "PRN Number" : "Certificate No"}
              </label>

              <input
                id="cert-verify-input"
                type="text"
                placeholder={
                  isPrnSearch ? "Enter PRN Number" : "Enter Certificate No"
                }
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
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

export default CertificateVerification;
