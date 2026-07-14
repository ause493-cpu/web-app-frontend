import React from 'react';

export default function UserProfile({ user }) {
  return (
    <div className="user-profile">
        <img src={user.avatarUrl} alt={`${user.name}'s avatar`} className="avatar" />
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>

      <div className="location-info">
        <h3>Location</h3>
        <p>City: {user.address?.city ?? 'City not available'}</p>
      </div>
    </div>
  );
}
