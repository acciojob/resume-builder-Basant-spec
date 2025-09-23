import React, { useState } from "react";
import { Provider } from "react-redux";
import { store } from "../store";

// Import all section components
import ProfilePage from "./ProfilePage";
import EducationPage from "./EducationPage";
import SkillsPage from "./SkillsPage";
import ProjectsPage from "./ProjectsPage";
import SocialPage from "./SocialPage";
import ResumeOutput from "./ResumeOutput";

// Import ProgressBar
import ProgressBar from "./ProgressBar";

const App = () => {
  const [page, setPage] = useState(0); // current page index

  // List of page components
  const pages = [
    <ProfilePage />,
    <EducationPage />,
    <SkillsPage />,
    <ProjectsPage />,
    <SocialPage />,
    <ResumeOutput />
  ];

  return (
    <Provider store={store}>
      <div className="container">
        {/* Progress Tracker */}
        <ProgressBar currentPage={page} />

        {/* Current Page */}
        {pages[page]}
        


       
        <div style={{ marginTop: "20px", display: "flex", gap:"32px" }}>
          {page > 0 && <button onClick={() => setPage(page - 1)}>Back</button>}
          {page < pages.length - 1 && <button onClick={() => setPage(page + 1)}>Next</button>}
        </div>
      </div>
    </Provider>
  );
};

export default App;
