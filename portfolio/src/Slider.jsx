import { Carousel, Container, Row, Col, Button, Badge } from "react-bootstrap";
import profilePhoto from "./assets/MY.jpg"; 
import "./App.css";

const Slider = () => {
  return (
    <section id="home" className="hero-slider-section min-vh-100">
      <Carousel fade interval={5000} controls={false} className="hero-carousel h-100">
        
        <Carousel.Item className="min-vh-100 d-flex align-items-center">
          <Container className="py-5">
            <Row className="align-items-center gy-5">
              
              <Col lg={7} className="text-start">
                <div className="d-inline-flex align-items-center gap-2 mb-3">
                  <span className="dot-sonar"></span>
                  <Badge bg="dark" className="badge-custom py-2 px-3">
                    Available for Hire
                  </Badge>
                </div>

                <p className="hero-tagline text-uppercase fw-semibold mb-2">
                  FRONTEND DEVELOPER
                </p>

                <h1 className="hero-title display-3 fw-bold mb-3">
                  &lt; Crafting modern & reactive web experiences/&gt;
                </h1>

                <p className="hero-description lead mb-4">
                  Hi, I'm Dharmik. I specialize in building highly interactive, responsive, and performant web interfaces using React and modern CSS frameworks.
                </p>

                
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <span className="tech-chip">React.js</span>
                  <span className="tech-chip">JavaScript</span>
                  <span className="tech-chip">Bootstrap 5</span>
                  <span className="tech-chip">CSS3/SASS</span>
                </div>

        
                <div className="d-flex flex-wrap gap-3 align-items-center mb-5">
                  <Button href="#contact" variant="primary" size="lg" className="btn-custom-primary shadow-lg">
                    Chat with me!
                  </Button>
                  <Button href="#work" variant="outline-light" size="lg" className="btn-custom-outline">
                    My Work
                  </Button>
                </div>

                <div className="social-links d-flex gap-4 pt-2 border-top border-secondary border-opacity-25">
                  <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
                  <a href="dharmikg@gmail.com">Email</a>
                </div>
              </Col>

             
              <Col lg={5} className="position-relative text-center">
                <div className="hero-visual-wrapper">
                  <div className="glow-backdrop"></div>
                  
                  <img
                    src={profilePhoto}
                    alt="Dharmik"
                    className="img-fluid profile-avatar position-relative"
                  />

                  <div className="floating-badge-light badge-react"> <span>React</span></div>
                  <div className="floating-badge-light badge-bootstrap"> <span>Bootstrap</span></div>
                  <div className="floating-badge-light badge-js"> <span>JavaScript</span></div>
                </div>
              </Col>

            </Row>
          </Container>
        </Carousel.Item>

       
        <Carousel.Item className="min-vh-100 d-flex align-items-center">
          <Container className="py-5">
            <Row className="align-items-center gy-5">
              
             
              <Col lg={7} className="text-start">
                <div className="d-inline-flex align-items-center gap-2 mb-3">
                  <span className="dot-sonar"></span>
                  <Badge bg="dark" className="badge-custom py-2 px-3">
                    3+ Years Coding
                  </Badge>
                </div>

                <p className="hero-tagline text-uppercase fw-semibold mb-2">
                  UI/UX & INTERACTIVE CODE
                </p>

                <h1 className="hero-title display-3 fw-bold mb-3">
                 &lt; Turning complex designs into clean React code/&gt;
                </h1>

                <p className="hero-description lead mb-4">
                  Passionate about pixel-perfect layouts, intuitive micro-interactions, and scalable frontend architectures.
                </p>

               
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <span className="tech-chip">State Management</span>
                  <span className="tech-chip">REST APIs</span>
                  <span className="tech-chip">Responsive Web Design</span>
                </div>

               
                <div className="d-flex flex-wrap gap-3 align-items-center mb-5">
                  <Button href="#work" variant="primary" size="lg" className="btn-custom-primary shadow-lg">
                    View Projects
                  </Button>
                  <Button href="#contact" variant="outline-light" size="lg" className="btn-custom-outline">
                    Get in Touch
                  </Button>
                </div>

               
                <div className="social-links d-flex gap-4 pt-2 border-top border-secondary border-opacity-25">
                  <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
                  <a href="mailto:mail@email.com">Email</a>
                </div>
              </Col>

              
              <Col lg={5} className="position-relative text-center">
                <div className="hero-visual-wrapper">
                  <div className="glow-backdrop"></div>
                  
                  <img
                    src={profilePhoto}
                    alt="Dharmik"
                    className="img-fluid profile-avatar position-relative"
                  />

                  <div className="floating-badge-light badge-react"> <span>React</span></div>
                  <div className="floating-badge-light badge-bootstrap"> <span>Bootstrap</span></div>
                  <div className="floating-badge-light badge-js"> <span>JavaScript</span></div>
                </div>
              </Col>

            </Row>
          </Container>
        </Carousel.Item>

      </Carousel>
    </section>
  );
};

export default Slider;