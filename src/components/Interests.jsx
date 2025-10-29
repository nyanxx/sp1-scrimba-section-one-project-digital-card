import profileData from "../assets/profile-data.json";

export default function Interests() {
  return (
    <section className="article-card">
      <h3>Interests</h3>
      <p>
        {profileData.interests}
      </p>
    </section>
  );
}
