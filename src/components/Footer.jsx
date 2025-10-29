import socialMedia from "../assets/socialMedia";
import profileData from "../assets/profile-data.json";

export default function Footer() {
  return (
    <footer>
      <a href={profileData.social.twitter} target="_blank">
        <img src={socialMedia.twitter} alt="twitter icon" />
      </a>
      <a href={profileData.social.instagram} target="_blank">
        <img src={socialMedia.instagram} alt="instagram icon" />
      </a>
      <a href={profileData.social.facebook} target="_blank">
        <img src={socialMedia.meta} alt="meta icon" />
      </a>
      <a href={profileData.social.github} target="_blank">
        <img src={socialMedia.github} alt="github icon" />
      </a>
    </footer>
  );
}
