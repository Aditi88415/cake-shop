// src/components/ProfilePage.jsx
import React from "react";

const ProfilePage = () => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  return (
    <div>
      <h1>My Profile</h1>
      <p><strong>Name:</strong> {userInfo.name}</p>
      <p><strong>Email:</strong> {userInfo.email}</p>
      <p><strong>Admin:</strong> {userInfo.isAdmin ? "Yes" : "No"}</p>
    </div>
  );
};

export default ProfilePage;
