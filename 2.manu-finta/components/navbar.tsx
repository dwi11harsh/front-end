export const Navbar = () => {
  const links = [
    {
      title: "Guide",
      href: "#",
    },
    {
      title: "Pricing",
      href: "#",
    },

    {
      title: "Login",
      href: "#",
    },
  ];
  return (
    <div className="navbar-root">
      <div className="navbar-logo">Fintastic</div>
      <div className="nav-links">
        {links.map((link, idx) => (
          <a key={link.title} href={link.href} className="nav-link-item">
            {link.title}
          </a>
        ))}
        <button className="nav-button">Start free trial</button>
      </div>
    </div>
  );
};
