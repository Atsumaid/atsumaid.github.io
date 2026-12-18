import "./Index.css";
import heroImg from "../assets/hero.webp";
import logoImg from "../assets/logo.svg";
import logoSquareImg from "../assets/logo_square.svg";
import performancesImg from "../assets/img/performances.webp";
import gamesImg from "../assets/img/games.webp";
import refreshmentsImg from "../assets/img/refreshments.webp";
import stampcardImg from "../assets/img/stampcard.webp";
import { Polaroid } from "../components/Polaroid";
import { Card } from "../components/Card";

export const Index = () => {
  const message = "❤ お帰りなさいませ、ご主人様、お嬢様！";
  const marqueeCopies = 10;
  return (
    <>
      <div className="hero">
        <div className="hero-container section">
          <div className="hero-title">
            <picture>
              <source media="(max-width: 768px)" srcSet={logoSquareImg} />
              <img src={logoImg} height="250" alt="Atsumaid" />
            </picture>
          </div>

          <div className="row hero-intro">
            <Polaroid src={heroImg} width={400} orientation="landscape" />
            <div>
              <p>
                Atsumare Maid Cafe is a continuation of the Bay Area’s oldest
                maid cafe. Serving Akiba maid culture through conventions and
                pop up events since 2007!
              </p>
              <p>
                Experience the magic of Atsumaid and meet our staff of over 100
                maids.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="marquee-background">
        <div className="marquee-container">
          <h2
            className="marquee-scroll"
            style={{ "--copies": marqueeCopies } as React.CSSProperties}
          >
            {Array.from({ length: marqueeCopies }, (_, i) => (
              <span key={i} aria-hidden="true">
                {message}
              </span>
            ))}
          </h2>
        </div>
      </div>
      <div className="section">
        <div className="row features">
          <div className="column">
            <h2>Performances</h2>
            <Polaroid
              src={performancesImg}
              height={180}
              orientation="landscape"
            />
            <p className="center">
              Cheer on your maids in their jpop idol performances!
            </p>
          </div>
          <div className="column">
            <h2>Games</h2>
            <Polaroid src={gamesImg} height={180} orientation="landscape" />
            <p className="center">
              Chat about your favorite anime or play games with maids at your
              table!
            </p>
          </div>
          <div className="column">
            <h2>Refreshments</h2>
            <Polaroid
              src={refreshmentsImg}
              height={180}
              orientation="landscape"
            />
            <p className="center">
              Delicious food and drinks taste even better with our moe
              enchantment!
            </p>
          </div>
        </div>
        <div className="story">
          <h2 className="header">Our Story</h2>
          <div className="row story-body">
            <div>
              <p>
                In 2007, FanimeCon was among the first anime conventions to
                feature a maid cafe in their programming. Fanimaid Cafe was a
                pioneer for Akiba maid culture in the west, and grew to a staff
                of 100 maids over nearly two decades of operation.
              </p>
              <p>
                Founded by the former Fanimaids, Atsumare Maid Cafe is the next
                chapter in Fanimaid’s story. For our 20th anniversary year, we
                celebrate our history as well as our future as we launch this
                brand new, independently owned and operated popup cafe.
              </p>
            </div>
            <img
              className="polaroid stampcard"
              src={stampcardImg}
              width={400}
              alt="Stamp card reading “Thank you for 20 years!” with a stamp for every year from 2007 to 2027"
            />
          </div>
        </div>
      </div>
      <div className="announcements-container">
        <div>
          <h2 className="header">Announcements</h2>
          <Card title="- IMPORTANT ANNOUNCEMENT -">
            <p>
              We regret to inform you that Fanimaid Cafe has been formally cut
              from FanimeCon 2027 programming due to restructuring within
              FanimeCon’s leadership.
            </p>
            <p>
              We would like to extend our heartfelt thanks to our longtime fans
              and supporters. We have made so many precious memories, and truly
              cherished our time with you. While Fanime has been our home for
              the last 19 years, it is our community of treasured Goshujinsama
              and maids that made Fanimaid Cafe what it was.
            </p>
            <p>
              That’s why we won't let this be goodbye. Instead, we’re starting a
              new chapter for our 20th anniversary year. The former Fanimaids
              are launching a new, fully independent project: Atsumare Maid
              Cafe!
            </p>
            <p>
              It is only thanks to your long time support that Fanimaid grew to
              the community it is today, and we need your support now more than
              ever. We look forward to welcoming you home in our next chapter!
            </p>
            <p>
              Sincerely,
              <br />
              Atsumare Maid Cafe Staff
            </p>
            <p>
              For business inquiries please email{" "}
              <a href="mailto:atsumaid@gmail.com">atsumaid@gmail.com</a>
            </p>
          </Card>
        </div>
      </div>
    </>
  );
};
