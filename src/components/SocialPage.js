import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";



const SocialPage = () => {
  const social = useSelector((state) => state.social); // get social links from store
  const dispatch = useDispatch();
  const [link, setLink] = useState(""); // input state

  const handleAdd = () => {
    if (!link) return; // prevent empty input
    dispatch({ type: "ADD_SOCIAL", payload: link });
    setLink(""); // reset input
  };

  return (
    <div>
      <h2>Social Media</h2>
      <input
        placeholder="Social Media URL"
        value={link}
        onChange={(e) => setLink(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {social.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
};

export default SocialPage;
