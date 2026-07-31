import React from 'react';

export default function UserProfile({ user }) {
  if (!user) return null;

  const city = user.address?.city ?? 'Unknown';

  return (
    <div className="user-profile">
      <img src={user.avatarUrl} alt={`${user.name}'s avatar`} className="avatar" />
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>

      <div className="location-info">
        <h3>Location</h3>
        <p>City: {city}</p>
      </div>
    </div>
  );
}
