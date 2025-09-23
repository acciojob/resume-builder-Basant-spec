import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const EducationPage = () => {
  const education = useSelector((state) => state.education); // get education list from store
  const dispatch = useDispatch();
  const [edu, setEdu] = useState({ courseName: "", completionYear: "", college: "", percentage: "" });

  // Add a new education entry
  const handleAdd = () => {
    if (!edu.courseName || !edu.college) return; // simple validation
    dispatch({ type: "ADD_EDUCATION", payload: edu });
    setEdu({ courseName: "", completionYear: "", college: "", percentage: "" }); // reset inputs
  };

  // Delete education entry
  const handleDelete = (index) => {
    dispatch({ type: "DELETE_EDUCATION", index });
  };

  return (
    <div>
      <h2>Education</h2>
      <input
        placeholder="Course Name"
        value={edu.courseName}
        onChange={(e) => setEdu({ ...edu, courseName: e.target.value })}
      /><br/>
      <input
        placeholder="Completion Year"
        value={edu.completionYear}
        onChange={(e) => setEdu({ ...edu, completionYear: e.target.value })}
      /><br/>
      <input
        placeholder="College"
        value={edu.college}
        onChange={(e) => setEdu({ ...edu, college: e.target.value })}
      /><br/>
      <input
        placeholder="Percentage"
        value={edu.percentage}
        onChange={(e) => setEdu({ ...edu, percentage: e.target.value })}
      /><br/>
      <button onClick={handleAdd}>Add Education</button>

      <ul>
        {education.map((e, i) => (
          <li key={i}>
            {e.courseName} - {e.college} ({e.completionYear})
            <button onClick={() => handleDelete(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EducationPage;
