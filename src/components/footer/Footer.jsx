import "../../styles/footer.css";


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-left">
          <p className="footer-title">Email para Contato</p>
          <a href="mailto:hello@figma.com">userkauedias@gmail.com</a>

        </div>

        <div className="footer-right">
          <p className="footer-title">Other projects</p>

          <div className="footer-socials">
            <a href="https://github.com/kauediaszz">GitHub</a>
            <a href="https://www.linkedin.com/in/kaue-dias-527405219/">LinkedIn</a>
          </div>

          <p className="footer-text">
            © 2025 Dieta I.A. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
