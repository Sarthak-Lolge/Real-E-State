import { Col, Row } from "react-bootstrap";

function Footer() {
  return (
    <div className=" py-5 px-3 text-light" style={{backgroundColor : "#17313E"}}>
      <Row className="w-100">
        <Col xs={12} md={6} lg={4} className="mb-4">
          <h1 className="me-auto my-2"><em>HomeNest</em></h1>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text.
          </p>
        </Col>

        <Col xs={12} md={6} lg={4} className="mb-4 ps-lg-5">
          <h3>Company</h3>
          <ul className="list-unstyled " style={{cursor:"pointer"}}>
            <li>Home</li>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Privacy Policy</li>
          </ul>
        </Col>

        <Col xs={12} md={12} lg={4}>
          <h3>Subscribe to our newsletter</h3>
          <p>The latest news, articles, and resources, sent to your inbox weekly.</p>
          <form className="d-flex flex-column">
            <input
              type="text"
              placeholder="Enter your email"
              className="form-control mb-2"
            />
            <input
              type="submit"
              value="Submit"
              className="btn btn-primary w-50"
            />
          </form>
        </Col>
      </Row>
    </div>
  );
}

export default Footer;
