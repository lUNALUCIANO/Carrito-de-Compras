// src/components/Pago.jsx
import React from "react";
import { Container, Row, Col, Card, ListGroup, Form, Button, Modal } from "react-bootstrap";

export default function Pago({
  cart,
  currency,
  total,
  method,
  showModal,
  formData,
  openMethod,
  closeModal,
  handleChange,
  handleSubmit,
}) {
  return (
    <Container className="my-5">
      <Row className="g-4">
        {/* Carrito */}
        <Col lg={5} className="order-lg-1 order-2">
          <Card className="shadow-sm sticky-top" style={{ top: "20px" }}>
            <Card.Header className="bg-dark text-white">Detalle de tu compra</Card.Header>
            <ListGroup variant="flush">
              {cart.length === 0 ? (
                <ListGroup.Item>No hay productos en el carrito.</ListGroup.Item>
              ) : (
                cart.map((p, i) => (
                  <ListGroup.Item key={i} className="d-flex justify-content-between align-items-center">
                    <div>
                      <div className="fw-bold">{p.name}</div>
                      <small className="text-muted">Cantidad: {p.qty || 1}</small>
                    </div>
                    <div>
                      {(p.price * (p.qty || 1)).toFixed(2)} {currency}
                    </div>
                  </ListGroup.Item>
                ))
              )}
              <ListGroup.Item className="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span>{(total || 0).toFixed(2)} {currency}</span>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>

        {/* Medios de pago */}
        <Col lg={7} className="order-lg-2 order-1">
          <Card className="shadow-sm">
            <Card.Header className="bg-primary text-white">Medios de pago</Card.Header>
            <Card.Body>
              <div className="d-grid gap-3">
                <Button variant="primary" size="lg" onClick={() => openMethod("MercadoPago")}>MercadoPago</Button>
                <Button variant="outline-primary" size="lg" onClick={() => openMethod("Tarjeta Crédito")}>Tarjeta de Crédito</Button>
                <Button variant="outline-success" size="lg" onClick={() => openMethod("Tarjeta Débito")}>Tarjeta de Débito</Button>
                <Button variant="outline-dark" size="lg" onClick={() => openMethod("CVU")}>Transferencia / CVU</Button>
              </div>

              <hr />

              <h6>Instrucciones rápidas</h6>
              <ul className="small text-muted">
                <li>Selecciona un medio de pago y completa los datos en la ventana.</li>
                <li>Los datos de tarjeta deben tokenizarse o enviarse al servidor.</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Modal de pago */}
      <Modal show={showModal} onHide={closeModal} centered>
        <Form onSubmit={handleSubmit}>
          <Modal.Header closeButton>
            <Modal.Title>Pago: {method}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3" controlId="nombre">
              <Form.Label>Nombre</Form.Label>
              <Form.Control name="nombre" placeholder="Nombre completo" value={formData.nombre} onChange={handleChange} required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="telefono">
              <Form.Label>Teléfono</Form.Label>
              <Form.Control
                name="telefono"
                placeholder="Teléfono"
                pattern="^[0-9]{8,15}$"
                title="Solo números (8-15 dígitos)"
                value={formData.telefono}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email</Form.Label>
              <Form.Control
                name="email"
                type="email"
                placeholder="email@ejemplo.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            {(method === "Tarjeta Crédito" || method === "Tarjeta Débito") && (
              <>
                <Form.Group className="mb-3" controlId="cardName">
                  <Form.Label>Nombre en la tarjeta</Form.Label>
                  <Form.Control name="cardName" placeholder="Nombre y apellido" value={formData.cardName} onChange={handleChange} required />
                </Form.Group>

                <Form.Group className="mb-3" controlId="cardNumber">
                  <Form.Label>Número de tarjeta</Form.Label>
                  <Form.Control name="cardNumber" placeholder="1234 5678 9012 3456" pattern="\d{12,19}" value={formData.cardNumber} onChange={handleChange} required />
                </Form.Group>

                <div className="d-flex gap-2">
                  <Form.Group className="mb-3 flex-fill" controlId="expiry">
                    <Form.Label>Vencimiento (MM/AA)</Form.Label>
                    <Form.Control name="expiry" placeholder="MM/AA" pattern="^(0[1-9]|1[0-2])\/\d{2}$" value={formData.expiry} onChange={handleChange} required />
                  </Form.Group>

                  <Form.Group className="mb-3" style={{ width: 120 }} controlId="cvv">
                    <Form.Label>CVV</Form.Label>
                    <Form.Control name="cvv" placeholder="123" pattern="\d{3,4}" value={formData.cvv} onChange={handleChange} required />
                  </Form.Group>
                </div>

                <p className="small text-muted">En producción tokeniza la tarjeta con el SDK del proveedor.</p>
              </>
            )}

            {method === "CVU" && (
              <>
                <Form.Group className="mb-3" controlId="cvu">
                  <Form.Label>CVU / CBU</Form.Label>
                  <Form.Control name="cvu" placeholder="Número de CVU / CBU" value={formData.cvu} onChange={handleChange} required />
                </Form.Group>

                <Form.Group className="mb-3" controlId="alias">
                  <Form.Label>Alias (opcional)</Form.Label>
                  <Form.Control name="alias" placeholder="alias.banco.usuario" value={formData.alias} onChange={handleChange} />
                </Form.Group>

                <p className="small text-muted">Incluye en el concepto el número de pedido al hacer la transferencia.</p>
              </>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={closeModal}>Cancelar</Button>
            <Button variant="primary" type="submit">Confirmar pago</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
}
