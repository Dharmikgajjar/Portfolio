
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import quizImg from './assets/quiz.jpg';
import WeatherImg from './assets/weather.jpg';
import ecommerceImg from './assets/E-commerce.jpg';


const projects = [
  {
    title: "Quiz App",
    image: quizImg,
    tech: "Html • CSS  • Js ",
    link: "https://github.com/Dharmikgajjar/Javascript-project/blob/main/Quizapp" 
  },
  {
    title: "Weather App",
    image: WeatherImg, 
    tech: "API • JavaScript",
    link: "https://github.com/Dharmikgajjar/Weather-app.git"
  },
  {
    title: "E-commerce Crud",
    image: ecommerceImg, 
    tech: "Logic • State Management• Js-Crud",
    link: "https://github.com/Dharmikgajjar/E-commerce-project.git" 
  }
];

const Work = () => {
  return (
    <section id="work" className="py-5">
      <Container>
        
        <h2 className="text-center mb-5 fw-bold">
          Featured Work
        </h2>

        <Row className="g-4">
          {projects.map((item, index) => (
            <Col md={4} key={index}>
              
            
              <Card className="custom-project-card border-0 bg-dark text-white">
                
                <Card.Img 
                  src={item.image} 
                  alt={item.title}
                  className="project-image"
                />
                
               
                <Card.ImgOverlay className="project-overlay d-flex flex-column justify-content-end p-4">
                  <div className="project-content">
                    <Card.Title className="project-title fs-4 fw-bold mb-1">
                      {item.title}
                    </Card.Title>
                    
                    <Card.Text className="project-tech mb-3">
                      {item.tech}
                    </Card.Text>
                    
                    
                    <Button 
                      href="https://github.com/Dharmikgajjar" 
                      target="_blank"
                      variant="outline-light" 
                      className="project-btn rounded-pill px-4"
                    >
                  View Project
                  </Button>
                    
                  </div>
                </Card.ImgOverlay>

              </Card>

            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Work;