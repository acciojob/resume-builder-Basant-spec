import React from "react";
import { useSelector } from "react-redux";

const ResumeOutput = () => {
  const profile = useSelector((state) => state.profile);
  const education = useSelector((state) => state.education);
  const skills = useSelector((state) => state.skills);
  const projects = useSelector((state) => state.projects);
  const social = useSelector((state) => state.social);

  return (
    <div>
      <h2>Final Resume Output</h2>

      <h3>Profile</h3>
      <p>{profile.fname} {profile.lname}</p>
      <p>Phone: {profile.phone}</p>
      <p>Address: {profile.address}</p>
      <p>Image URL: {profile.url}</p>

      <h3>Education</h3>
      <ul>
        {education.map((e, i) => (
          <li key={i}>
            {e.courseName} - {e.college} ({e.completionYear}) - {e.percentage}%
          </li>
        ))}
      </ul>

      <h3>Skills</h3>
      <ul>
        {skills.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <h3>Projects</h3>
      <ul>
        {projects.map((p, i) => (
          <li key={i}>
            {p.projectName} ({p.techStack}) - {p.description}
          </li>
        ))}
      </ul>

      <h3>Social Media</h3>
      <ul>
        {social.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
};

export default ResumeOutput;
