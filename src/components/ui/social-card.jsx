import React from "react";
import "./social-card.css";

const InstagramIcon = () => (
  <svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" className="sc-svg" aria-hidden="true">
    <path d="M 9.9980469 3 C 6.1390469 3 3 6.1419531 3 10.001953 L 3 20.001953 C 3 23.860953 6.1419531 27 10.001953 27 L 20.001953 27 C 23.860953 27 27 23.858047 27 19.998047 L 27 9.9980469 C 27 6.1390469 23.858047 3 19.998047 3 L 9.9980469 3 z M 22 7 C 22.552 7 23 7.448 23 8 C 23 8.552 22.552 9 22 9 C 21.448 9 21 8.552 21 8 C 21 7.448 21.448 7 22 7 z M 15 9 C 18.309 9 21 11.691 21 15 C 21 18.309 18.309 21 15 21 C 11.691 21 9 18.309 9 15 C 9 11.691 11.691 9 15 9 z M 15 11 A 4 4 0 0 0 11 15 A 4 4 0 0 0 15 19 A 4 4 0 0 0 19 15 A 4 4 0 0 0 15 11 z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="sc-svg" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="sc-svg" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const DEFAULT_SOCIAL_LINKS = [
  {
    href: "https://www.instagram.com/apurvk28",
    label: "Instagram",
    icon: <InstagramIcon />,
    className: "sc-box1",
    delay: "0s",
  },
  {
    href: "https://x.com/KhairnarApurv",
    label: "X (Twitter)",
    icon: <XIcon />,
    className: "sc-box2",
    delay: "0.15s",
  },
  {
    href: "https://www.linkedin.com/in/apurvk28",
    label: "LinkedIn",
    icon: <LinkedInIcon />,
    className: "sc-box3",
    delay: "0.3s",
  },
];

const SocialBox = ({ href, label, icon, className, delay }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    title={label}
    className={`sc-box ${className}`}
    style={{ transitionDelay: delay }}
  >
    <span className="sc-icon">{icon}</span>
  </a>
);

export function SocialCard({
  title = "Socials",
  socialLinks = DEFAULT_SOCIAL_LINKS,
}) {
  return (
    <div className="sc-wrap">
      <div className="sc-header">
        <span className="sc-heading">Social Profiles</span>
        <p className="sc-sub hidden md:block">
          Hover over the card to reveal and connect across platforms.
        </p>
        <p className="sc-sub md:hidden">
          Click on the card to reveal and connect across platforms.
        </p>
      </div>

      <div
        className="sc-card"
        tabIndex={0}
        aria-label="Social Profiles"
        onClick={(e) => e.currentTarget.focus()}
      >
        <div className="sc-background" />
        <div className="sc-logo">{title}</div>

        {socialLinks.map((link, index) => (
          <SocialBox
            key={index}
            href={link.href}
            label={link.label}
            icon={link.icon}
            className={link.className}
            delay={link.delay}
          />
        ))}

        <div className="sc-box sc-box4" style={{ transitionDelay: "0.45s" }} />
      </div>
    </div>
  );
}

export default SocialCard;
