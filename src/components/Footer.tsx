import * as React from "react";
import { InstagramIcon, YoutubeIcon } from "./Icons";

const LINK_CLASS =
  "flex items-center gap-2 py-1 text-sm hover:text-white transition-colors duration-200";

const Footer: React.FC = () => {
  return (
    <footer className="flex flex-col items-center gap-1 text-center text-shadow">
      <div className="flex flex-wrap justify-center gap-x-5">
        <a
          href="https://www.instagram.com/jkipurimarina/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram JKI Puri Marina"
          className={LINK_CLASS}
        >
          <InstagramIcon />
          <span>@jkipurimarina</span>
        </a>
        <a
          href="https://www.youtube.com/@jkipurimarina"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube JKI Puri Marina"
          className={LINK_CLASS}
        >
          <YoutubeIcon />
          <span>@jkipurimarina</span>
        </a>
      </div>
      <p className="text-xs">Puri Anjasmoro Blok G1 no.15, Semarang</p>
    </footer>
  );
};

export default Footer;
