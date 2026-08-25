import { useRef, useState } from "react";
import "./App.css";

function App() {
  const fileInputRef = useRef(null);

  const [profileImage, setProfileImage] = useState(
    "https://i.pravatar.cc/300?img=12"
  );

  const [likeCount, setLikeCount] = useState(0);

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (event) => {
    const selectedFile = event.target.files[0];

    if (selectedFile) {
      const imageUrl = URL.createObjectURL(selectedFile);
      setProfileImage(imageUrl);
    }
  };

  const handleLike = () => {
    setLikeCount((previousCount) => previousCount + 1);
  };

  return (
    <div className="app">

      <div className="profile-card">

        {/* Top Header */}
        <div className="profile-header">
          <div className="brand">
            <div className="brand-icon">P</div>

            <div>
              <h2>PROFILE</h2>
              <span>PERSONAL SPACE</span>
            </div>
          </div>

          <div className="online-status">
            <span></span>
            ONLINE
          </div>
        </div>

        {/* Profile Section */}
        <div className="profile-content">

          <p className="section-label">
            PROFILE PICTURE
          </p>

          <h1>
            Create Your <span>Profile.</span>
          </h1>

          <p className="description">
            Upload your favorite picture and personalize
            your profile with a simple image preview.
          </p>

          {/* Profile Image */}
          <div className="image-container">

            <div className="image-ring">
              <img
                src={profileImage}
                alt="Profile"
                className="profile-image"
              />
            </div>

            <div className="camera-icon">
              📷
            </div>

          </div>

          {/* Hidden File Input */}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageChange}
            className="hidden-file-input"
          />

          {/* Upload Button */}
          <button
            className="upload-button"
            onClick={handleUploadClick}
          >
            <span>↑</span>
            Upload Image
          </button>

          <p className="file-info">
            JPG, PNG or GIF • Choose an image from your device
          </p>

          {/* Like Section */}
          <div className="like-section">

            <div className="like-info">
              <span className="heart">♥</span>

              <div>
                <strong>{likeCount}</strong>
                <small>Likes</small>
              </div>
            </div>

            <button
              className="like-button"
              onClick={handleLike}
            >
              ♥ Like
            </button>

          </div>

        </div>

        {/* Information Cards */}
        <div className="feature-section">

          <div className="feature-card purple-card">
            <div className="feature-icon">01</div>

            <div>
              <small>FEATURE</small>
              <strong>USE REF</strong>
            </div>
          </div>

          <div className="feature-card yellow-card">
            <div className="feature-icon">02</div>

            <div>
              <small>INPUT</small>
              <strong>IMAGE FILE</strong>
            </div>
          </div>

          <div className="feature-card blue-card">
            <div className="feature-icon">03</div>

            <div>
              <small>PREVIEW</small>
              <strong>LIVE IMAGE</strong>
            </div>
          </div>

          <div className="feature-card green-card">
            <div className="feature-icon">04</div>

            <div>
              <small>LIKES</small>
              <strong>{likeCount} TOTAL</strong>
            </div>
          </div>

        </div>

        <footer>
          React Profile Dashboard • useRef & useState
        </footer>

      </div>

    </div>
  );
}

export default App;