import Carousel from "react-bootstrap/Carousel";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { assets, projectsData } from "../assets/assets";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Title from "./Title";
function Projects() {
  return (
    <div className="mt-5">
      {/* <div className="text-center ">
        <p className="fs-1 ">
          <b>Projects</b>
          <span style={{ textDecoration: "underline" }}> Completed</span>
        </p>
        <p className="px-5">
          Crafting Spaces, Building Legacies—Explore Our Portfolio
        </p>
      </div> */}

      <Title text1={'Projects'} text2={'Completed'} text3={'Crafting Spaces, Building Legacies—Explore Our Portfolio'}/>

      <div className="container-md ">
        <Row>
          {projectsData.map((items) => {
            return (
              <Col className="p-auto">
                <Card style={{ width: "18rem" , marginTop:"20px", marginBottom:"20px"}} className="mx-auto">
                  <Card.Img variant="top" style={{height:"300px"}} src={items.image} />
                  <Card.Body>
                    <Card.Title>{items.title}</Card.Title>
                    <Card.Text>{items.price}</Card.Text>
                    <Card.Text>{items.location}</Card.Text>
                    {/* <Button variant="primary">Go somewhere</Button> */}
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

export default Projects;
