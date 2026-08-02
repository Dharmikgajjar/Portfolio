const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg portfolio-navbar">
      <div className="container">

        
        <a className="navbar-brand logo" href="#">
          <span>&lt;</span>
          Portfolio
          <span>/&gt;</span>
        </a>


        
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>


        <div className="collapse navbar-collapse" id="navbarMenu">

          <ul className="navbar-nav ms-auto gap-2">

            <li className="nav-item">
              <a 
                href="#home" 
                className="nav-link active-link"
              >
                Home
              </a>
            </li>


            <li className="nav-item">
              <a 
                href="#work" 
                className="nav-link"
              >
                Projects
              </a>
            </li>


            <li className="nav-item">
              <a 
                href="#contact" 
                className="nav-link"
              >
                Contact
              </a>
            </li>

          </ul>

        </div>

      </div>
    </nav>
  );
};


export default Header;