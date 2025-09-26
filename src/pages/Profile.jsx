import React, { useState, useEffect } from 'react';
import "./Profile.css";
import Navbar from '../components/Navbar'; // Importing Navbar component (you need to create this separately)
// Import CSS for styling


const Profile = () => {
  // State to hold user profile data — TO BE POPULATED FROM BACKEND
  const [userProfile, setUserProfile] = useState({
    name: '',           // Will come from DB
    email: '',          // Will come from DB
    phone: '',          // Will come from DB
    location: '',       // Will come from DB
    bio: '',            // Will come from DB
    avatarUrl: '',      // Will come from DB (URL to image)
    joinDate: '',       // Will come from DB
    totalListings: 0,   // Will come from DB
    totalReviews: 0,    // Will come from DB
    rating: 0,          // Will come from DB (average rating)
  });

  // State for edit mode toggle
  const [isEditing, setIsEditing] = useState(false);

  // TEMPORARY MOCK DATA — Replace with API call in useEffect
  // ⚠️ FUTURE BACKEND INTEGRATION: Fetch user data from your API endpoint
  useEffect(() => {
    // Example: fetch('/api/user/profile', { headers: { 'Authorization': 'Bearer ' + token } })
    // .then(res => res.json())
    // .then(data => setUserProfile(data))

    // Mock data for now — remove when connecting to backend
    setUserProfile({
      name: 'Alex Rivera',
      email: 'alex.rivera@example.com',
      phone: '+1 (555) 123-4567',
      location: 'Austin, TX',
      bio: 'Passionate about creating unique experiences. I love hosting and meeting travelers from around the world!',
      avatarUrl: 'https://via.placeholder.com/150', // Replace with actual uploaded image URL from DB
      joinDate: 'March 2022',
      totalListings: 3,
      totalReviews: 89,
      rating: 4.8,
    });
  }, []);

  // Handle form submission when saving profile
  const handleSaveProfile = (e) => {
    e.preventDefault();
    // ⚠️ FUTURE BACKEND INTEGRATION: Send updated profile to API
    // Example: fetch('/api/user/profile', {
    //   method: 'PUT',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(userProfile)
    // })
    // .then(res => res.json())
    // .then(data => {
    //   setUserProfile(data);
    //   setIsEditing(false);
    // });

    alert('Profile saved! (Mock)'); // Remove in production
    setIsEditing(false);
  };

  // Handle input changes during edit
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="profile-page">
      {/* Import Navbar */}
      <Navbar />

      <main className="profile-container">
        <div className="profile-card">
          <div className="profile-header">
            <img
              src={userProfile.avatarUrl}
              alt={`${userProfile.name}'s avatar`}
              className="profile-avatar"
            />
            <div className="profile-info">
              <h1 className="profile-name">{userProfile.name}</h1>
              <p className="profile-location">📍 {userProfile.location}</p>
              <div className="profile-stats">
                <span>⭐ {userProfile.rating} ({userProfile.totalReviews} reviews)</span>
                <span>🏠 {userProfile.totalListings} listings</span>
                <span>📅 Member since {userProfile.joinDate}</span>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <div className="section-header">
              <h2>About Me</h2>
              {!isEditing && (
                <button
                  className="edit-button"
                  onClick={() => setIsEditing(true)}
                >
                  ✏️ Edit
                </button>
              )}
            </div>
            {isEditing ? (
              <form onSubmit={handleSaveProfile} className="profile-form">
                <textarea
                  name="bio"
                  value={userProfile.bio}
                  onChange={handleInputChange}
                  placeholder="Tell guests about yourself..."
                  className="bio-input"
                />
                <div className="form-row">
                  <input
                    type="text"
                    name="phone"
                    value={userProfile.phone}
                    onChange={handleInputChange}
                    placeholder="Phone number"
                    className="input-field"
                  />
                  <input
                    type="email"
                    name="email"
                    value={userProfile.email}
                    onChange={handleInputChange}
                    placeholder="Email address"
                    className="input-field"
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" className="save-button">💾 Save Changes</button>
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => setIsEditing(false)}
                  >
                    ❌ Cancel
                  </button>
                </div>
              </form>
            ) : (
              <p className="profile-bio">{userProfile.bio}</p>
            )}
          </div>

          {/* Future sections can be added here: Listings, Reviews, Settings, etc. */}
          <div className="profile-section">
            <h2>My Listings</h2>
            <p className="coming-soon">🔜 Coming soon — will display user’s active listings from database.</p>
          </div>

          <div className="profile-section">
            <h2>Reviews</h2>
            <p className="coming-soon">🔜 Coming soon — will fetch and display reviews left by guests.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;