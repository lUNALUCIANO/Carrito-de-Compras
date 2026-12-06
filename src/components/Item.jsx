import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Col from "react-bootstrap/Col"
import { useNavigate } from 'react-router'

function Item({ item }) {
  const navigate = useNavigate()

  return (
    <Col lg={3} className="mb-5">
      <Card className="h-100 d-flex flex-column align-items-center text-center">
        <Card.Img
          variant="top"
          src={item.image}
          className="img-fluid rounded"
          style={{
            width: "150px",      // ancho más pequeño
            height: "150px",     // alto fijo
            objectFit: "cover",  // mantiene proporción y recorta si hace falta
            marginTop: "10px"    // opcional: un poco de espacio arriba
          }}
        />
        <Card.Body>
          <Card.Title>{item.name}</Card.Title>
          <Card.Text>${item.price}</Card.Text>
          <Button onClick={() => navigate(`/detalle/${item.id}`)}>Ver más</Button>
        </Card.Body>
      </Card>
    </Col>
  )
}

export default Item
