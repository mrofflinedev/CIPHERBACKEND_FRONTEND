import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="ClassCipher home">
          <span className="brand-mark" aria-hidden="true">CC</span>
          <span>
            <span className="brand-name">ClassCipher</span>
            <span className="brand-caption">Learning community</span>
          </span>
        </Link>
        <p className="header-note">A place to learn, grow and belong</p>
      </div>
    </header>
  );
}
export default Header;
