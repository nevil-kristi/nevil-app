import React from "react";
import "./User.css";

const User = ({ user }) => {
  return (
    <div className="user-card">
      <div className="user-name">
        <span>Name:</span> {user.name}
      </div>
      <div className="user-role">
        <span>Role:</span> {user.role}
      </div>
    </div>
  );
};

export default User;
