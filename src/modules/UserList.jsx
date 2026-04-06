import React, { useMemo, useState } from "react";
import users from "../dataset/user.json";
import User from "./User";
import "./User.css";

const Loader = () => {
  return (
    <div className="loader">
      <div className="loader-spinner"></div>
    </div>
  );
};

const UserListFilter = ({
  selectedRole,
  handleRoleChange,
  handleClearFilters,
  showAllUsers,
  handleShowAllUsers,
}) => {
  return (
    <div className="user-list-filter-container">
      <h1>User List</h1>
      <div className="user-list-filter-content">
        <div className="show-users">
          <label htmlFor="show-users">
            <span className="cursor-pointer"> Show Users</span>
          </label>
          <input
            id="show-users"
            className="cursor-pointer"
            type="checkbox"
            checked={showAllUsers}
            onChange={(e) => {
              handleShowAllUsers(e.target.checked);
            }}
          />
        </div>
        <label htmlFor="select-role">Select Role: </label>
        <select
          id="select-role"
          value={selectedRole}
          onChange={(e) => handleRoleChange(e.target.value)}
          className="cursor-pointer"
        >
          <option value="none">None</option>
          <option value="Admin">Admin</option>
          <option value="Customer">Customer</option>
          <option value="Vendor">Vendor</option>
        </select>
        {selectedRole !== "none" && (
          <button
            className="clear-filters-button cursor-pointer"
            onClick={handleClearFilters}
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

const UserList = () => {
  const [selectedRole, setSelectedRole] = useState("none");
  const [showAllUsers, setShowAllUsers] = useState(true);

  const filteredUsers = useMemo(() => {
    if (selectedRole === "none") {
      return users;
    }
    return users.filter((user) => user.role === selectedRole);
  }, [selectedRole]);

  const handleRoleChange = (role) => {
    setSelectedRole(role);
  };

  const handleClearFilters = () => {
    setShowAllUsers(true);
    setSelectedRole("none");
  };

  const handleShowAllUsers = (checked) => {
    setShowAllUsers(checked);
  };

  return (
    <div>
      <div className="user-list-container">
        <div className="user-list-filter">
          <UserListFilter
            selectedRole={selectedRole}
            handleRoleChange={handleRoleChange}
            handleClearFilters={handleClearFilters}
            showAllUsers={showAllUsers}
            handleShowAllUsers={handleShowAllUsers}
          />
        </div>

        {showAllUsers ? (
          <>
            <div className="user-list">
              {filteredUsers?.map((user) => (
                <User key={user.id} user={user} />
              ))}
            </div>
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default UserList;
