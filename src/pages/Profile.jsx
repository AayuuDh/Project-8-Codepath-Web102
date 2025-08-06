import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { skillOptions } from '../data/initialData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function Profile({ user, onSave, isSetup = false }) {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState({
    skills: {},
    interestedIn: [],
    selling: 'no',
  });
  const [isEditing, setIsEditing] = useState(isSetup);

  useEffect(() => {
    if (!user || user === 'guest') {
      navigate('/login');
    } else if (user.profile) {
      setProfileData(user.profile);
    }
  }, [user, navigate]);

  const handleSkillChange = (skill, value) => {
    setProfileData(prev => ({
      ...prev,
      skills: { ...prev.skills, [skill]: Number(value) }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(profileData);
    setIsEditing(false);
  };
  
  const chartData = Object.entries(profileData.skills)
    .filter(([, rating]) => rating > 0)
    .map(([name, rating]) => ({ name, rating }));


  if (!user || user === 'guest') return null;

  return (
    <div className="form-container">
      {isSetup && <h1>Complete Your Profile</h1>}
      {!isSetup && <h1>{user.username}'s Profile</h1>}
      
      {!isEditing ? (
        <div>
          <div className="profile-page">
            <div className="profile-sidebar">
                <h2>Profile Details</h2>
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Interested in Selling Artwork?</strong> {profileData.selling === 'yes' ? 'Yes' : 'No'}</p>
                 <h3>Art forms I want to learn:</h3>
                 <ul>
                    {profileData.interestedIn.map(item => <li key={item}>{item}</li>)}
                 </ul>
            </div>
            <div className="profile-main">
                <h2>My Skills</h2>
                 {chartData.length > 0 ? (
                    <div className="skills-chart" style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis domain={[0, 10]} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="rating" fill="var(--accent)" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                    <p>No skills rated yet.</p>
                )}
            </div>
          </div>
          <button onClick={() => setIsEditing(true)} style={{marginTop: '2rem'}}>Edit Profile</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h3>Rate your current skills (0-10):</h3>
          {skillOptions.map(skill => (
            <div className="form-group" key={skill}>
              <label htmlFor={skill}>{skill}</label>
              <select
                id={skill}
                value={profileData.skills[skill] || 0}
                onChange={(e) => handleSkillChange(skill, e.target.value)}
              >
                {[...Array(11).keys()].map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
          ))}

          <div className="form-group">
            <label>Which art forms would you want to learn?</label>
            <input 
                type="text" 
                placeholder="e.g., Pottery, Calligraphy"
                value={profileData.interestedIn.join(', ')}
                onChange={e => setProfileData({...profileData, interestedIn: e.target.value.split(',').map(s=>s.trim())})}
            />
          </div>
          
          <div className="form-group">
              <label>Are you interested in selling your artworks?</label>
              <select value={profileData.selling} onChange={e => setProfileData({...profileData, selling: e.target.value})}>
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
              </select>
          </div>

          <button type="submit">Save Profile</button>
        </form>
      )}
    </div>
  );
}

export default Profile;