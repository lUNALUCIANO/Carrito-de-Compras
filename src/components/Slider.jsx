import Carousel from 'react-bootstrap/Carousel';

function Slider() {
  const sliderContainer = {
    width: '100vw',
    maxHeight: '400px',
    overflow: 'hidden',
  };

  const sliderImg = {
    height: '400px',
    objectFit: 'cover',
  };

  return (
    <div style={sliderContainer}>
      <Carousel data-bs-theme="dark">
        <Carousel.Item>
          <img
            style={sliderImg}
            className="d-block w-100"
            src="https://source.unsplash.com/1600x600/?nature,water"
            alt="First slide"
          />
          <Carousel.Caption>
            <h5>Primer Slide</h5>
            <p>Hermosa vista de la naturaleza y el agua.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            style={sliderImg}
            className="d-block w-100"
            src="https://source.unsplash.com/1600x600/?city,night"
            alt="Second slide"
          />
          <Carousel.Caption>
            <h5>Segundo Slide</h5>
            <p>La ciudad iluminada por la noche.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            style={sliderImg}
            className="d-block w-100"
            src="https://source.unsplash.com/1600x600/?technology,code"
            alt="Third slide"
          />
          <Carousel.Caption>
            <h5>Tercer Slide</h5>
            <p>Tecnología y código en acción.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default Slider;
