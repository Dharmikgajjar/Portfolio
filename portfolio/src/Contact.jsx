
import { Container, Row, Col } from 'react-bootstrap';


const Contact = () => {
  return (
    <section id="contact" className="py-5 contact-section">
      <Container>
        
        <Row className="justify-content-center text-center mb-5">
          <Col lg={8}>
            <p className="cyan-subtitle mb-2">Got an idea?</p>
            <h2 className="display-4 fw-bold text-white mb-4">
              Let's create something New... 
            </h2>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col lg={9}>
            
            <form className="conversational-form">
              <h3 className="form-sentence text-white">
                Hello! My name is 
                <input type="text" className="inline-input" placeholder="Your Name" required /> 
                and I have an idea for 
                <input type="text" className="inline-input wide-input" placeholder="a website, app, or project" required />. 
                You can reach me at 
                <input type="email" className="inline-input" placeholder="....@email.com" required /> 
                to get the conversation started!
              </h3>
              
              <div className="text-center mt-5">
                <button type="submit" className="creative-submit-btn">
                  Send Message
                  <span className="btn-arrow">-&gt;</span>
                </button>
              </div>
            </form>
          </Col>
        </Row>

        
        <Row className="justify-content-center mt-5 pt-4">
          <Col lg={8} className="d-flex flex-wrap justify-content-center gap-3">
            <a href="dharmikg@gmail.com" className="contact-pill">
              <i className="bi bi-envelope"></i> dharmikg@gmail.com
            </a>
            <div className="contact-pill">
              <i className="bi bi-telephone"></i> +91 9998887654
            </div>
            <div className="contact-pill">
              <i className="bi bi-geo-alt"></i> India
            </div>
          </Col>
        </Row>

      </Container>
    </section>
  );
};

export default Contact;