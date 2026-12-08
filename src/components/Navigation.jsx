
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const menuItems = [
  {
    name: "GRIEVANCE",
    options: [
      { name: "Raise Grievance", link: "https://help-dgt.skillindiadigital.gov.in/portal/en/home" },
      { name: "Check Status", link: "https://help-dgt.skillindiadigital.gov.in/portal/en/home" }
    ]
  },
  {
    name: "DOWNLOAD",
    options: [
      { name: "Marksheet", link: "/download-marksheet" },
      { name: "Certificate", link: "/download-certificate" },
      { name: "Offline Legacy Upload Template", link: "https://dgt.skillindiadigital.gov.in/" }
    ]
  },
  {
    name: "VERIFICATION",
    options: [
      { name: "Marksheet", link: "/marksheet-verification" },
      { name: "Certificate", link: "/certificate-verification" }
    ]
  },
  {
    name: "IMPORTANT LINKS",
    options: [
      { name: "DGT", link: "https://dgt.gov.in/hi" },
      { name: "Apprenticeship", link: "https://www.apprenticeshipindia.gov.in/" },
      { name: "ITI Search", link: "https://dgt.skillindiadigital.gov.in/open-service-utilities/iti-search" },
      { name: "N.I.O.S", link: "https://nios.ac.in/" }
    ]
  }
];

function Navigation() {
  const navRef = useRef(null);

  const closeDropdowns = (exceptElement = null) => {
    if (!navRef.current) return;
    navRef.current.querySelectorAll("details.nav-dropdown[open]").forEach((el) => {
      if (el !== exceptElement) {
        el.removeAttribute("open");
      }
    });
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeDropdowns();
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  return (
    <nav className="navigation" ref={navRef}>
      <div className="mobile-menu-title">
        Navigation Menu
      </div>

      <div className="nav-links">
        {menuItems.map((item, index) => (
          <details
            className="nav-dropdown"
            key={index}
            onToggle={(e) => {
              if (e.currentTarget.open) {
                closeDropdowns(e.currentTarget);
              }
            }}
          >
            <summary>
              {item.name}
              <span className="arrow">⌄</span>
            </summary>

            <div className="dropdown-content">
              {item.options.map((option, i) => (
                <React.Fragment key={i}>
                  {option.link.startsWith("/") ? (
                    <Link to={option.link} onClick={() => closeDropdowns()}>
                      {option.name}
                    </Link>
                  ) : (
                    <a
                      href={option.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => closeDropdowns()}
                    >
                      {option.name}
                    </a>
                  )}
                </React.Fragment>
              ))}
            </div>
          </details>
        ))}

        <a
          href="https://dgt.skillindiadigital.gov.in/registration"
          className="nav-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          REGISTER AS EXAMINER
        </a>

        <a
          href="https://help-dgt.skillindiadigital.gov.in/portal/en/home"
          className="nav-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          HELP & SUPPORT
        </a>

        <a
          href="https://pmsetu.nimi.co.in/"
          className="nav-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          PM-SETU ToT
          <span className="orange-dot"></span>
        </a>
      </div>
    </nav>
  );
}

export default Navigation;
