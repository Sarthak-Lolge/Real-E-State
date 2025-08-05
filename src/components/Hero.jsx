import Button from "react-bootstrap/Button";
function Header() {
  return (
    <div
      className="mb-5  d-flex align-items-center w-100 overflow-hidden " id="Home"
      style={{
        backgroundImage: "url('./header_img.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "600px", // optional: adjust as needed
      }}
    >
      <div className="text-center mx-auto">
        <div>
          <h1 className="text-light fw-bold" style={{fontSize:"3rem"}}>Explore Homes and fit your dreams.</h1>
        </div>
        <div className="mt-4">
          <Button variant="outline-light mx-2 px-4">Projects</Button>
          <Button variant="outline-light mx-2 px-4 ">Contact Us</Button>
        </div>
      </div>
    </div>
  );
}

export default Header;
