
const OFFICIAL_WEBSITE =
  "https://dgt.skillindiadigital.gov.in/";

function Header() {
  return (
    <header className="header">

      {/* Logo Section */}
      <div className="brand-section">
        <img
          src="/image.png"
          alt="Portal Logos"
          className="portal-logo"
        />
      </div>

      {/* Header Buttons */}
      <div className="header-buttons">

        <a
          href={`${OFFICIAL_WEBSITE}result`}
          className="outline-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          RESULT
        </a>

        <a
          href={`${OFFICIAL_WEBSITE}result`}
          className="outline-btn registration-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instructor self registration on NIMS
        </a>

        <a
          href={OFFICIAL_WEBSITE}
          className="login-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          LOGIN
        </a>

      </div>

    </header>
  );
}

export default Header;
