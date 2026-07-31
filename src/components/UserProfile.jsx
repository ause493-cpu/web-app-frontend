import React from 'react';

export default function UserProfile({ user }) {
  // Guard: the component can be rendered before the user payload resolves,
  // or with a partial payload from the API. Bail out instead of throwing.
  if (!user) {
    return null;
  }

  const city = user.address?.city ?? 'Not provided';

  return (
    <div className="user-profile">
      <img src={user.avatarUrl} alt={`${user.name ?? 'User'}'s avatar`} className="avatar" />
      <h2>{user.name ?? 'Unknown user'}</h2>
      <p>Email: {user.email ?? 'Not provided'}</p>

      <div className="location-info">
        <h3>Location</h3>
        <p>City: {city}</p>
      </div>
    </div>
  );
}
