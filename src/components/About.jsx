import "../assets/assets";
import { assets } from "../assets/assets";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
function About() {
  return (
    <div id="about">
      <div className="text-center">
        <p className="fs-1" >
          <b>About</b> <span style={{textDecoration:"underline"}}>Our Brand</span>
        </p>
        <p className="px-5">Passionate About Properties, Dedicated to Your Vision</p>
      </div>

      <div className="container-md  ">
        <Row className="px-auto">
          <Col className="mt-4 ms-1">
            <img
              className="mb-4 mx-auto"
              src={assets.brand_img}
              style={{ height: "400px" }}
              alt=""
            />
          </Col>
          <Col className="mt-4 ms-4">
            <Row>
              <Col className="mb-">
                <h2>10+</h2>
                <p>Years Experinces</p>
              </Col>
              <Col>
                <h2>12+</h2>
                <p>Projects Completed</p>
              </Col>
            </Row>
            <Row>
              <Col>
                <h2>20+</h2>
                <p>Mn. Sq. Ft. Delivered</p>
              </Col>
              <Col>
                <h2>25+</h2>
                <p>Ongoing Projects</p>
              </Col>
            </Row>

            <p className="mb-5">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ad animi
              debitis incidunt perferendis repellendus dolore autem ratione
              dignissimos sit quisquam? Facilis fugit iusto labore temporibus
              laudantium et mollitia neque ratione?
            </p>
            <Button className="bg-primary px-4 mb-5">Learn more </Button>
          </Col>
        </Row>
      </div>
    </div>
  );
}

export default About;
