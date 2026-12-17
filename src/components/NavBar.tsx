import "./NavBar.css";

export const NavBar = () => {
  return (
    <div className="navbar">
      <ul>
        <li>
          <a href="/">Homepage</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/maids">Maids</a>
        </li>
        <li>
          <a href="/calendar">Calendar</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>
    </div>
  );
};
