type FooterProps = {
  currentYear: number;
};

function Footer({ currentYear }: FooterProps) {
  return (
    <footer id="rodape" className="site-footer">
      <div className="container footer-wrap">
        <p>© {currentYear} Cleyton Furtado</p>
        <p>
          <a href="mailto:cleytontest@gmail.com">cleytontest@gmail.com</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
