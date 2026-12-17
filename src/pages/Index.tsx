// import { Carousel } from "../components/Carousel";
import "./Index.css";
import heroImg from "../assets/hero.png";
import logoImg from "../assets/logo.svg";
import performancesImg from "../assets/img/image.png";
import gamesImg from "../assets/img/image copy.png";
import foodImg from "../assets/img/image copy 2.png";
import { Polaroid } from "../components/Polaroid";
import { Card } from "../components/Card";

export const Index = () => {
  const message = "❤ お帰りなさいませ、ご主人様、お嬢様！";
  return (
    <>
      <div className="hero">
        <div className="hero-container section">
          <div className="hero-title">
            <img src={logoImg} height="250" />
          </div>

          <div className="row">
            <Polaroid src={heroImg} width={400} orientation="landscape" />
            {/* <img src={heroImg} className="rounded" width="480" /> */}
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
          <h2 className="marquee-scroll">
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} aria-hidden="true" style={{ width: "461px" }}>
                {message}
              </span>
            ))}
          </h2>
        </div>
      </div>
      <div className="about section">
        <div className="row">
          <div className="column">
            <h2>Performances</h2>
            <Polaroid
              src={performancesImg}
              height={200}
              orientation="landscape"
            />
            {/* <img src={performancesImg} className="rounded" height={200} /> */}
            <p className="center">
              Cheer on your maids in their jpop idol performances!
            </p>
          </div>
          <div className="column">
            <h2>Games</h2>
            <Polaroid src={gamesImg} height={200} orientation="landscape" />
            {/* <img src={gamesImg} className="rounded" height={200} /> */}
            <p className="center">
              Chat about your favorite anime or play games with maids at your
              table!
            </p>
          </div>
          <div className="column">
            <h2>Refreshments</h2>
            <Polaroid src={foodImg} height={200} orientation="landscape" />
            {/* <img src={foodImg} className="rounded" height={200} /> */}
            <p className="center">
              Delicious food and drinks taste even better with our moe
              enchantment!
            </p>
          </div>
        </div>
        <h2 className="header">Our Story</h2>
        <div className="row">
          <div>
            <p>
              In 2007, FanimeCon was among the first anime conventions to
              feature a maid cafe in their programming. Fanimaid Cafe was a
              pioneer for Akiba maid culture in the west, and grew to a staff of
              100 maids over nearly two decades of operation.
            </p>
            <p>
              Founded by the former Fanimaids, Atsumare Maid Cafe is the next
              chapter in Fanimaid’s story. For our 20th anniversary year, we
              celebrate our history as well as our future as we launch this
              brand new, independently owned and operated popup cafe.
            </p>
          </div>
        </div>
      </div>
      <div className="announcements-container">
        <div className="announcements-section">
          <h2 className="header">Announcements</h2>
          <Card>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </Card>
          <Card title="Lorem ipsum dolor sit amet, consectetur adipiscing elit">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </Card>
          <Card
            title="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua."
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </Card>
          <Card thumbnail={heroImg}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </Card>
          <Card
            title="Lorem ipsum dolor sit amet, consectetur adipiscing elit"
            thumbnail={heroImg}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
            <br />
            <br />
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
            aspernatur aut odit aut fugit, sed quia consequuntur magni dolores
            eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est,
            qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit,
            sed quia non numquam eius modi tempora incidunt ut labore et dolore
            magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis
            nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut
            aliquid ex ea commodi consequatur? Quis autem vel eum iure
            reprehenderit qui in ea voluptate velit esse quam nihil molestiae
            consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla
            pariatur?
            <br />
            <br />
            At vero eos et accusamus et iusto odio dignissimos ducimus qui
            blanditiis praesentium voluptatum deleniti atque corrupti quos
            dolores et quas molestias excepturi sint occaecati cupiditate non
            provident, similique sunt in culpa qui officia deserunt mollitia
            animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis
            est et expedita distinctio. Nam libero tempore, cum soluta nobis est
            eligendi optio cumque nihil impedit quo minus id quod maxime placeat
            facere possimus, omnis voluptas assumenda est, omnis dolor
            repellendus. Temporibus autem quibusdam et aut officiis debitis aut
            rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint
            et molestiae non recusandae. Itaque earum rerum hic tenetur a
            sapiente delectus, ut aut reiciendis voluptatibus maiores alias
            consequatur aut perferendis doloribus asperiores repellat.
          </Card>
          <Card
            title="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua."
            thumbnail={heroImg}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </Card>
        </div>
      </div>
    </>
  );
};
