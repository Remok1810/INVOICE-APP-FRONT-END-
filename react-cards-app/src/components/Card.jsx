import { Card as BCard, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Card({ title, description, logo, link }) {
  const navigate = useNavigate();

  return (
    <BCard className="m-3 shadow" style={{ width: "18rem" }}>
      <BCard.Img variant="top" src={logo} height="150" />
      <BCard.Body>
        <BCard.Title>{title}</BCard.Title>
        <BCard.Text>{description}</BCard.Text>
        <Button variant="primary" onClick={() => navigate(link)}>
          Go
        </Button>
      </BCard.Body>
    </BCard>
  );
}

export default Card;
