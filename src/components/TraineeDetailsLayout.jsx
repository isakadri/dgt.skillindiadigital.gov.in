import "./MarksheetVerification.css";

function TraineeDetailsLayout({
  title = "Trainee Details",
  onBack,
  record,
  leftFields,
  rightFields,
  cardClassName = "",
  emptyMessage,
  children
}) {
  return (
    <div className="marksheet-page">
      <div className={`marksheet-card ${cardClassName}`.trim()}>
        <div className="marksheet-heading marksheet-listing-header">
          <span>{title}</span>

          <button
            type="button"
            className="listing-back-btn"
            onClick={onBack}
          >
            ← BACK
          </button>
        </div>

        {record ? (
          <div className="trainee-details-body">
            <div className="trainee-avatar-wrapper">
              <div className="trainee-avatar">
                <img src={record.photoUrl} alt={record.traineeName} />
              </div>
            </div>

            <div className="trainee-details-grid">
              <div className="trainee-details-col">
                {leftFields.map((field) => (
                  <div className="trainee-detail-row" key={field.label}>
                    <span className="trainee-detail-label">{field.label}</span>
                    <span className="trainee-detail-value">{field.value}</span>
                  </div>
                ))}
              </div>

              <div className="trainee-details-col">
                {rightFields.map((field) => (
                  <div className="trainee-detail-row" key={field.label}>
                    <span className="trainee-detail-label">{field.label}</span>
                    <span className="trainee-detail-value">{field.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {children}
          </div>
        ) : (
          <div className="listing-empty">{emptyMessage}</div>
        )}
      </div>
    </div>
  );
}

export default TraineeDetailsLayout;
