import React from "react";

export default function UserProfile({ user }) {
  const displayName = user?.name ?? "Unknown user";
  const email = user?.email ?? "Not provided";
  const city = user?.address?.city ?? "Not provided";

  return (
    <div className="user-profile">
      {user?.avatarUrl ? (
        <img
          src={user.avatarUrl}
          alt={`${displayName}'s avatar`}
          className="avatar"
        />
      ) : null}
      <h2>{displayName}</h2>
      <p>Email: {email}</p>

      <div className="location-info">
        <h3>Location</h3>
        <p>City: {city}</p>
      </div>
    </div>
  );
}
