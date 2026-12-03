import VadoseMark from "./VadoseMark";
import { profile } from "../data/profile";

const links = [
  { href: "#layers", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Projects" },
];

export default function Header() {
  return (
    <header className="site-header wrap">
      <a href="#top" className="brand">
        <VadoseMark />
        {profile.name}
      </a>
      <nav aria-label="Main" className="site-nav">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a href="#contact" className="nav-contact">
          Contact
        </a>
      </nav>
    </header>
  );
}
