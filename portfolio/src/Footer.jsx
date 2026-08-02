
import { Container } from 'react-bootstrap';

const Footer = () => {


  return (
    <footer className="bg-dark text-center text-white py-5">
      <Container>
        
        <h4 className="fw-bold mb-2">Dharmik Gajjar</h4>
        <p className="mb-4">Full Stack Developer</p>
        
      
        <div className="d-flex justify-content-center gap-3 mb-4">
          <a href="https://github.com/Dharmikgajjar" target="_blank" rel="noreferrer" className="social-link">
            <i className="bi bi-github"></i>
          </a>
          <a href="https://linkedin.com/in/Dharmikgajjar" target="_blank" rel="noreferrer" className="social-link">
            <i className="bi bi-linkedin"></i>
          </a>
          <a href="https://twitter.com/Dharmikgajjar" target="_blank" rel="noreferrer" className="social-link">
            <i className="bi bi-twitter-x"></i>
          </a>
        </div>

        <small className="text-white-50">
         2026 All Rights Reserved.
        </small>

      </Container>
    </footer>
  );
};

export default Footer;