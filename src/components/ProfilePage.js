import React from "react";
import { useSelector, useDispatch } from "react-redux";

const ProfilePage = () => {
  const profile = useSelector((state) => state.profile); // get profile state
  const dispatch = useDispatch(); // for dispatching actions

  // Update profile fields
  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_PROFILE",
      payload: { [e.target.name]: e.target.value }
    });
  };

  return (
    <div>
      <h2>Profile</h2>
      <input
        name="fname"
        placeholder="First Name"
        value={profile.fname}
        onChange={handleChange}
      /><br/>
      <input
        name="lname"
        placeholder="Last Name"
        value={profile.lname}
        onChange={handleChange}
      /><br/>
      <input
        name="phone"
        placeholder="Phone"
        value={profile.phone}
        onChange={handleChange}
      /><br/>
      <input
        name="address"
        placeholder="Address"
        value={profile.address}
        onChange={handleChange}
      /><br/>
      <input
        name="url"
        placeholder="Image URL"
        value={profile.url}
        onChange={handleChange}
      /><br/>
    </div>
  );
};

export default ProfilePage;
