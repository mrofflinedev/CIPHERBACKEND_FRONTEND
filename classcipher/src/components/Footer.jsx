function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span className="footer-brand">ClassCipher</span>
        <p>Supporting every learner, every day.</p>
        <p>&copy; {new Date().getFullYear()} ClassCipher</p>
      </div>
    </footer>
  );
}
export default Footer;
