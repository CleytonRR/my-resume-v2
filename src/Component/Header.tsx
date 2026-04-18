function Header() {
  return (
    <header className="site-header" id="topo">
      <div className="container nav-wrap">
        <a className="brand" href="#topo" aria-label="Voltar ao topo">
          Cleyton Furtado
        </a>
        <nav aria-label="Menu principal">
          <ul className="menu">
            <li>
              <a href="#sobre">Sobre mim</a>
            </li>
            <li>
              <a href="#projetos">Meus Projetos</a>
            </li>
            <li>
              <a href="#rodape">Contato</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
