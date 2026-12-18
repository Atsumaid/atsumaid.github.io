import img from "../assets/hero.webp";
import "./About.css";

export const About = () => {
  return (
    <>
      <div className="about--divider" />
      <h2>About Us</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          margin: "2em",
          gap: "2em",
        }}
      >
        <div style={{ width: "500px" }}>
          <p>
            <b>お帰りなさいませご主人様！</b> After serving our community for 20
            years, former Fanimaid Cafe staff are launching a new, fully
            independent chapter!
          </p>
          <p>
            Founded in 2007, our cafe has been a pillar of our community and
            played a major role in anime convention maid cafe history. It has
            been our greatest honor to serve our goshujinsama as one of the
            oldest and largest maid cafes on the west coast.
          </p>
          <p>
            Unfortunately, as of 2027, Fanimecon will no longer be able to
            support us as a maid cafe or department. Outgrowing our home con is
            bittersweet, but we won't let this stop us from welcoming you home
            like we always have! We sincerely hope to see many new and familiar
            faces in our next phase of operations ♡♡
          </p>

          <p>
            <b>What is Project Moe Moving Day?</b> Moe Moving Day is the
            announcement hub for our next maid cafe project. It took us 20 years
            to get to where we are, so we are taking the utmost care to prepare
            our next debut. By the time we meet again, everything from our logo
            to our aprons will be ironed flat and wrinkle-free. Please check
            back often and <a href="">join our email list</a> to stay up to date
            with our progress!
          </p>

          <p>
            <b>How can I help?</b> Our community has always been shaped by the
            love of our precious Goshujinsama. We couldn't have gotten here
            without you, and that's why you are so important in our next step
            forward! We have lots planned over the next year, so{" "}
          </p>

          <p>
            <b>Want to collaborate with us?</b> We at the Moe Moving Day Project
            are looking for a home! Please send us a message on our{" "}
            <a href="/contact">contact page</a> for business inquiries.
          </p>
          {/* <p>
          <b>お帰りなさいませご主人様！</b> We are Atsumaid, a nonprofit
          collective of bay area maid cafes run by former Fanimaids. After
          serving our community for 20 years, we have begun our next fully
          independent chapter.
        </p>
        <p>
          <b>What is Atsumaid?</b> Our name is a play on the Japanese word{" "}
          <i>atsume</i>, meaning <i>collection</i>, because we are not just one
          maid cafe but a collection of officially and unofficially affiliated
          cafes.
        </p>
        <p>
          We provide a home base and community for the many maids of the bay
          area, supporting each maid in one off events and projects, as well as
          creating a collaborative space to learn new skills and make new
          friends!
        </p>
        <p>
          <b>Want to work with us?</b> Atsumaid is always looking for our next
          venue! Please send us a message on our{" "}
          <a href="/contact">contact page</a> for business inquiries.
        </p>
        <p>
          <b>Want to join us?</b> Keep an eye on our{" "}
          <a href="/calendar">calendar</a> for audition dates!
        </p>
        <p>
          <b>Our History</b> Fanimaid Cafe was founded in 2007 as one of the
          earliest anime convention pop up maid cafes in the US. Fanimaid ran as
          part of Fanimecon's regular programming for 19 years until 2026. In
          2027 the Fanimaid Staff made the difficult decision to leave their
          home con and rebrand into the independent Atsumaid brand in order to
          continue bringing akiba culture to the bay area!
        </p> */}
        </div>
        <div>
          <img src={img} width="300px" />
          <br />
          <img
            src="https://www.fanime.com/wp-content/uploads/2026/04/fanimaid_group-1024x648.png"
            width="300px"
          />
        </div>
      </div>
    </>
  );
};
