import { useRef, useState, useEffect } from 'react'
import '../App.css'

// Default profile information
const defaultProfile = {
  name: 'Your Name',
  email: 'your.email@example.com',
  phone: '',
  location: '',
  bio: 'Welcome to my Task Manager!'
}

// Safely retrieve saved data
function getSavedData(key, fallback) {
  try {
    const savedData = localStorage.getItem(key)

    return savedData !== null
      ? JSON.parse(savedData)
      : fallback
  } catch {
    return fallback
  }
}

function Profile() {

  const fileInputRef = useRef(null)

  // Load profile information
  const [profile, setProfile] = useState(() =>
    getSavedData('taskManagerProfile', defaultProfile)
  )

  const [formData, setFormData] = useState(() =>
    getSavedData('taskManagerProfile', defaultProfile)
  )

  // Load saved photo and avatar
  const [photo, setPhoto] = useState(() =>
    localStorage.getItem('taskManagerPhoto') || ''
  )

  const [selectedAvatar, setSelectedAvatar] = useState(() =>
    localStorage.getItem('taskManagerAvatar') || '👩🏻'
  )

  const [isEditing, setIsEditing] = useState(false)
  const [savedMessage, setSavedMessage] = useState('')

  // Available avatars
  const avatars = [
    '👩🏻', '👩🏼', '👩🏽', '👩🏾',
    '👨🏻', '👨🏼', '👨🏽',
    '🧑🏻', '🧑🏼', '🧑🏽'
  ]

  // Save profile data whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(
        'taskManagerProfile',
        JSON.stringify(profile)
      )

      localStorage.setItem(
        'taskManagerPhoto',
        photo
      )

      localStorage.setItem(
        'taskManagerAvatar',
        selectedAvatar
      )
    } catch (error) {
      console.error('Profile storage error:', error)
      setSavedMessage(
        'Unable to save. Try a smaller profile picture.'
      )
    }
  }, [profile, photo, selectedAvatar])

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Upload profile picture
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.')
      e.target.value = ''
      return
    }

    // Keep the image small for browser storage
    if (file.size > 1024 * 1024) {
      alert('Please select an image smaller than 1 MB.')
      e.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      setPhoto(reader.result)
      setSelectedAvatar('')
    }

    reader.onerror = () => {
      alert('Unable to read the selected image.')
    }

    reader.readAsDataURL(file)
    e.target.value = ''
  }

  // Save profile changes
  const handleSave = () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Name and email are required.')
      return
    }

    setProfile({
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim()
    })

    setIsEditing(false)
    setSavedMessage('Profile updated successfully!')

    setTimeout(() => {
      setSavedMessage('')
    }, 3000)
  }

  // Cancel editing
  const handleCancel = () => {
    setFormData(profile)
    setIsEditing(false)
  }

  // Remove uploaded photo
  const removePhoto = () => {
    setPhoto('')
    setSelectedAvatar('👩🏻')
  }

  // Choose avatar
  const chooseAvatar = (avatar) => {
    setSelectedAvatar(avatar)
    setPhoto('')
  }

  return (

    <div className="profile-page">

      {/* Page Heading */}

      <div className="profile-heading">
        <h1>My Profile 👤</h1>
        <p>
          Manage your personal information and account details.
        </p>
      </div>

      {/* Success Message */}

      {savedMessage && (
        <div className="profile-success">
          ✅ {savedMessage}
        </div>
      )}

      {/* Profile Header */}

      <div className="profile-header-card">

        <div className="profile-avatar-section">

          <div className="profile-avatar">

            {photo ? (
              <img src={photo} alt="Profile" />
            ) : (
              <span>{selectedAvatar}</span>
            )}

          </div>

          <div className="avatar-actions">

            <button
              className="upload-photo-btn"
              onClick={() => fileInputRef.current.click()}
            >
              📷 Upload Photo
            </button>

            {photo && (
              <button
                className="remove-photo-btn"
                onClick={removePhoto}
              >
                Remove Photo
              </button>
            )}

          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handlePhotoUpload}
          />

        </div>

        <div className="profile-header-info">

          <h2>{profile.name || 'Your Name'}</h2>

          <p>{profile.email}</p>

          <span className="profile-member-badge">
            ✨ Task Manager Member
          </span>

        </div>

        <button
          className="edit-profile-btn"
          onClick={() => {
            setFormData(profile)
            setIsEditing(true)
          }}
        >
          ✏️ Edit Profile
        </button>

      </div>

      {/* Avatar Selection */}

      <div className="profile-section">

        <h2>Choose Your Avatar 🎨</h2>

        <p>Select an avatar or upload your own picture.</p>

        <div className="avatar-options">

          {avatars.map((avatar, index) => (

            <button
              key={index}
              className={`avatar-option ${
                selectedAvatar === avatar && !photo
                  ? 'avatar-selected'
                  : ''
              }`}
              onClick={() => chooseAvatar(avatar)}
              title="Choose avatar"
            >
              {avatar}
            </button>

          ))}

        </div>

      </div>

      {/* Personal Information */}

      <div className="profile-section">

        <div className="profile-section-heading">

          <h2>Personal Information</h2>

          <p>Your basic profile details.</p>

        </div>

        <div className="profile-form">

          {/* Full Name */}

          <div className="profile-field">

            <label>Full Name</label>

            <input
              type="text"
              name="name"
              value={isEditing ? formData.name : profile.name}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Enter your name"
            />

          </div>

          {/* Email */}

          <div className="profile-field">

            <label>Email Address</label>

            <input
              type="email"
              name="email"
              value={isEditing ? formData.email : profile.email}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Enter your email"
            />

          </div>

          {/* Phone */}

          <div className="profile-field">

            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              value={isEditing ? formData.phone : profile.phone}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Enter your phone number"
            />

          </div>

          {/* Location */}

          <div className="profile-field">

            <label>Location</label>

            <input
              type="text"
              name="location"
              value={isEditing ? formData.location : profile.location}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Enter your location"
            />

          </div>

          {/* About Me */}

          <div className="profile-field full-width">

            <label>About Me</label>

            <textarea
              name="bio"
              value={isEditing ? formData.bio : profile.bio}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Write something about yourself"
              rows="4"
            />

          </div>

        </div>

        {/* Edit Actions */}

        {isEditing && (

          <div className="profile-form-actions">

            <button
              className="save-profile-btn"
              onClick={handleSave}
            >
              💾 Save Changes
            </button>

            <button
              className="cancel-profile-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>

          </div>

        )}

      </div>

      {/* Account Information */}

      <div className="profile-section account-section">

        <h2>Account Information</h2>

        <div className="account-info-row">

          <span>Account Type</span>

          <strong>Personal Account</strong>

        </div>

        <div className="account-info-row">

          <span>Account Status</span>

          <strong className="account-active">
            🟢 Active
          </strong>

        </div>

      </div>

    </div>

  )
}

export default Profile