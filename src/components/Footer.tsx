import "./Footer.css";
import fbImg from "../assets/facebook.svg";
import igImg from "../assets/ig.svg";
import ytImg from "../assets/yt.svg";

export const Footer = () => {
  return (
    <div className="footer">
      <div className="section">
        <div className="column footer-socials">
          <h3 className="center">
            Follow us on our socials!
            <br />
            #atsumaid
            <br />
            #moemovingday
          </h3>
          <div className="row">
            <a href="https://facebook.com/atsumaid" target="_blank">
              <img src={fbImg} height="48" width="48" />
            </a>
            <a href="https://www.instagram.com/atsumaid/" target="_blank">
              <img src={igImg} height="48" width="48" />
            </a>
            <a href="https://www.youtube.com/@atsumaid" target="_blank">
              <img src={ytImg} height="60" width="60" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
