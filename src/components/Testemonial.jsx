import { assets, testimonialsData } from "../assets/assets";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Title from "./Title";
function Testemonial() {
  return (
    <div className="mt-5">
      

      <Title text1={'Customer'} text2={'Testimonials'} text3={'Real Stories from Those Who Found Home with Us'}/>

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
