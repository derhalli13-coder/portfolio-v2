"use client";

export default function Nav() {
  return (
    <nav className="top">
      <div className="wrap row">
        <a href="#top" className="brand">
          Omar <i>Derhalli</i>
        </a>
        <ul>
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#essays">Thinking</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
