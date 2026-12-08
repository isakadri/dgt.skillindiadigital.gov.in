
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";

import "./App.css";
import Announcement from "./components/Announcement";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import MarksheetContent from "./components/MarksheetContent";
import MarksheetVerification from "./components/MarksheetVerification";
import MarksheetListing from "./components/MarksheetListing";
import LegacyMarksheetDetails from "./components/LegacyMarksheetDetails";
import ConsolidatedMarksheet from "./components/ConsolidatedMarksheet";
import DownloadCertificate from "./components/DownloadCertificate";
import DownloadCertificateListing from "./components/DownloadCertificateListing";
import CertificateVerification from "./components/CertificateVerification";
import CertificateDetails from "./components/CertificateDetails";
import DownloadMarksheetListing from "./components/DownloadMarksheetListing";
function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Announcement />
        <Header />
        <Navigation />

        <Routes>
          <Route
            path="/"
            element={<MarksheetContent />}
          />

          <Route
            path="/marksheet-verification"
            element={<MarksheetVerification />}
          />

          <Route
            path="/marksheet-listing"
            element={<MarksheetListing />}
          />

          <Route
            path="/legacy-marksheet-details"
            element={<LegacyMarksheetDetails />}
          />

          <Route
            path="/consolidated-marksheet"
            element={<ConsolidatedMarksheet />}
          />

          <Route
            path="/download-marksheet"
            element={
              <MarksheetVerification
                title="Download Marksheet"
                includeDob
              />
            }
          />

          <Route
                path="/download-marksheet-listing"
                element={<DownloadMarksheetListing />}
          />

          <Route
            path="/download-certificate"
            element={<DownloadCertificate />}
          />

          <Route
            path="/download-certificate-listing"
            element={<DownloadCertificateListing />}
          />

          <Route
            path="/certificate-verification"
            element={<CertificateVerification />}
          />

          <Route
            path="/certificate-details"
            element={<CertificateDetails />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
