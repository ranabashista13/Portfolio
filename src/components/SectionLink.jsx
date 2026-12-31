import { Link, useLocation } from "react-router-dom";

/**
 * On the home page this is a native anchor (smooth scroll, no router
 * interception). On other pages it routes back home and then scrolls.
 */
export default function SectionLink({ id, children, ...rest }) {
  const { pathname } = useLocation();

  if (pathname === "/") {
    return (
      <a href={`#${id}`} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link to={`/#${id}`} {...rest}>
      {children}
    </Link>
  );
}
