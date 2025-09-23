import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const ProjectsPage = () => {
  const projects = useSelector((state) => state.projects); // get projects from store
  const dispatch = useDispatch();
  const [proj, setProj] = useState({ projectName: "", techStack: "", description: "" });

  const handleAdd = () => {
    if (!proj.projectName) return; // simple validation
    dispatch({ type: "ADD_PROJECT", payload: proj });
    setProj({ projectName: "", techStack: "", description: "" }); // reset input
  };

  const handleDelete = (index) => {
    dispatch({ type: "DELETE_PROJECT", index });
  };

  return (
    <div>
      <h2>Projects</h2>
      <input
        placeholder="Project Name"
        value={proj.projectName}
        onChange={(e) => setProj({ ...proj, projectName: e.target.value })}
      /><br/>
      <input
        placeholder="Tech Stack"
        value={proj.techStack}
        onChange={(e) => setProj({ ...proj, techStack: e.target.value })}
      /><br/>
      <input
        placeholder="Description"
        value={proj.description}
        onChange={(e) => setProj({ ...proj, description: e.target.value })}
      /><br/>
      <button onClick={handleAdd}>Add Project</button>

      <ul>
        {projects.map((p, i) => (
          <li key={i}>
            {p.projectName} ({p.techStack}) - {p.description}
            <button onClick={() => handleDelete(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectsPage;
