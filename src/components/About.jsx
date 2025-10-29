import profileData from "../assets/profile-data.json";

export default function About() {
  return (
    <section className="article-card">
      <h3>About</h3>
      <p>{profileData.about}</p>
    </section>
  );
}
