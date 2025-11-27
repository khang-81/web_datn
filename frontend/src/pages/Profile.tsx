import { useAuth } from '../contexts/AuthContext'
import './Profile.css'

const Profile = () => {
  const { user } = useAuth()

  return (
    <div className="profile">
      <h1>My Profile</h1>
      <div className="profile-card">
        <div className="profile-info">
          <div className="info-row">
            <strong>Username:</strong>
            <span>{user?.username}</span>
          </div>
          <div className="info-row">
            <strong>Email:</strong>
            <span>{user?.email}</span>
          </div>
          <div className="info-row">
            <strong>Role:</strong>
            <span>{user?.role}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile

