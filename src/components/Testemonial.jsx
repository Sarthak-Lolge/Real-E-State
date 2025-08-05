import { assets, testimonialsData } from "../assets/assets";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
function Testemonial() {
  return (
    <div className="mt-5">
      <div className="text-center ">
        <p className="fs-1 ">
          <b>Customer</b>
          <span style={{ textDecoration: "underline" }}> Testimonials</span>
        </p>
        <p className="px-5">Real Stories from Those Who Found Home with Us</p>
      </div>

      <div className="container-md">
        <Row>
          {testimonialsData.map((items) => {
            return (
              <Col>
              <Card style={{ width: "18rem",  marginTop:"20px", marginBottom:"20px"}} className="mx-auto text-center pt-2 shadow p-3 mb-5 bg-white rounded">
                <div>
                  <Card.Img variant="top" className="" style={{height:"100px", width:"100px"}} src={items.image} />
                  </div>
                <Card.Body>
                  <Card.Title>{items.name}</Card.Title>
                  <Card.Text>{items.title}</Card.Text>
                  <Card.Text>{
                    Array.from({length: items.rating},(item,index)=>(
                      <img src={assets.star_icon}></img>
                    ))
                  }</Card.Text>
                  <Card.Text>{items.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            );
          })}
        </Row>
      </div>
    </div>
  );
}

export default Testemonial;
