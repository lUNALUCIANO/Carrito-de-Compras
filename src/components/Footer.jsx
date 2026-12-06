import Container from "react-bootstrap/Container"
import Row from "react-bootstrap/Row"
import Col from "react-bootstrap/Col"
import Nav from "react-bootstrap/Nav"
import { useNavigate } from "react-router"

export default function Footer() {
  const navigate = useNavigate ()
  return (
    <footer className="bg-secondary text-light m-4 mt-5 pt-4 pb-3 rounded">
      <Container>
        <Row className="text-center text-md-start">
          <Col md={4} className="mb-3">
            <h5>MonnDistribuidora</h5>
            <p className="small mb-0">
              ©Todos los derechos reservados.
            </p>
          </Col>

          <Col md={4} className="mb-3">
            <h5>Enlaces</h5>
            <Nav className="flex-column">
              <Nav.Link href="/" className="text-light p-0 mb-1">
                Inicio
              </Nav.Link>
              <Nav.Link href="/productos" className="text-light p-0 mb-1">
                Productos
              </Nav.Link>
              <Nav.Link href="/contacto" className="text-light p-0 mb-1">
                Contacto
              </Nav.Link>
            </Nav>
          </Col>

          <Col md={4} className="mb-3">
            <h5>Contacto</h5>
            <p className="small mb-1">📍 Buenos Aires, Argentina</p>
            <p className="small mb-1">📧 contacto@MooDistribuidora.com</p>
            <p className="small">📞 +54 113816-1716</p>
          </Col>
        </Row>

        <Row className="text-center mt-3">
          <Col>
            <p className="small mb-0">Desarrollado con ❤️ usando React y Bootstrap</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
