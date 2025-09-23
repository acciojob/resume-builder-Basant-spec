import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";



const SkillsPage = () => {
  const skills = useSelector((state) => state.skills); // get skills from store
  const dispatch = useDispatch();
  const [skill, setSkill] = useState(""); // input state

  const handleAdd = () => {
    if (!skill) return; // prevent empty skill
    dispatch({ type: "ADD_SKILL", payload: skill });
    setSkill(""); // reset input
  };

  const handleDelete = (index) => {
    dispatch({ type: "DELETE_SKILL", index });
  };

  return (
    <div>
      <h2>Skills</h2>
      <input
        placeholder="Skill"
        value={skill}
        onChange={(e) => setSkill(e.target.value)}
      />
      <button onClick={handleAdd}>Add Skill</button>

      <ul>
        {skills.map((s, i) => (
          <li key={i}>
            {s} <button onClick={() => handleDelete(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillsPage;
