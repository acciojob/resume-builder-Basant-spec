import React from "react";

const sections = ["Profile", "Education", "Skills", "Projects", "Social"];

const ProgressBar = ({ currentPage }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
      {sections.map((section, index) => (
        <React.Fragment key={index}>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                backgroundColor: index <= currentPage ? "#007BFF" : "#ccc",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto",
              }}
            >
              {index + 1}
            </div>
            <span style={{ fontSize: 12 }}>{section}</span>
          </div>
          {index < sections.length - 1 && (
            <div
              style={{
                flex: 1,
                height: 4,
                backgroundColor: index < currentPage ? "#007BFF" : "#ccc",
              }}
            ></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default ProgressBar;
