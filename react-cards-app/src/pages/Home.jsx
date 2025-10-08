import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "./Home.css"; // Custom CSS for hover & theme

function Home() {
  const navigate = useNavigate();

  const cards = [
    { title: "Wipro", path: "/wipro", variant: "dark" },
    { title: "TCS", path: "/tcs", variant: "dark" },
  ];

  return (
    <div className="home-bg min-vh-100 d-flex align-items-center">
      <Container>
        {/* Company Cards */}
        <Row className="justify-content-center">
          {cards.map((card) => (
            <Col key={card.title} xs={12} md={4} className="mb-4">
              <Card className="text-center shadow card-hover h-100">
                <Card.Body>
                  <Card.Title className="text-black fs-3">{card.title}</Card.Title>
                  <Button
                    variant={card.variant}
                    className="mt-3"
                    onClick={() => navigate(card.path)}
                  >
                    Go to {card.title}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Total Report Button */}
        <Row className="justify-content-center mt-4">
          <Col xs={12} md={4}>
            <Button
              variant="light"
              className="w-100 fs-5 py-2"
              onClick={() => navigate("/total-report")}
            >
              Total Report
            </Button>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;
