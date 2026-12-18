import "./SocialBar.css";
import fbImg from "../assets/facebook.svg";
import igImg from "../assets/ig.svg";
import ytImg from "../assets/yt.svg";

export const SocialBar = () => {
  return (
    <div className="socialbar">
      <ul>
        <li>
          <a
            href="https://facebook.com/atsumaid"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <img src={fbImg} alt="" height="32" width="32" />
          </a>
        </li>
        <li>
          <a
            href="https://www.instagram.com/atsumaid/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <img src={igImg} alt="" height="32" width="32" />
          </a>
        </li>
        <li>
          <a
            href="https://www.youtube.com/@atsumaid"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <img src={ytImg} alt="" height="40" width="40" />
          </a>
        </li>
      </ul>
    </div>
  );
};
