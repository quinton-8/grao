import Link from "next/link";

const NAV_LINKS = [
  { href: "/discover", label: "Discover" },
  { href: "/fields", label: "Work Fields" },
  { href: "/inquiries", label: "Inquiries" },
  { href: "/messages", label: "Messages" },
  { href: "/profile", label: "Profile" },
];

export function NavBar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="brand">
          <span className="brand-dot" aria-hidden="true" />
          Grao
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
