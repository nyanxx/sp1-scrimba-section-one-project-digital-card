import profileData from "../assets/profile-data.json";
import profileImage from "../assets/gg-person.png"

export default function Info() {
  return (
    <section className="info-section">
      {/* <img src={profileData.profile.image} alt="Profile Photo" /> */}
      <img src={profileImage} alt="Profile Photo" />
      <h1>{profileData.profile.name}</h1>
      <span>{profileData.profile.title}</span>
      <span>{profileData.profile.phone}</span>
      <div className="info-contact-buttons">
        <div className="button">
          <span>Email</span>
        </div>
        <div className="button">
          <span>LinkedIn</span>
        </div>
      </div>
    </section>
  );
}
