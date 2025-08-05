
import Title from "./Title";

function Contact() {
  return (
    <div className="mt-5 my-5">
      <Title
        text1={"Contact"}
        text2={"With Us"}
        text3={"Ready to Make a Move? Let’s Build Your Future Together"}
      />

      <div className="d-flex justify-content-center align-items-center mt-5">
        <form className="d-flex flex-column w-50">
          <label>Name:</label>
          <input
            type="text"
            placeholder="Your name"
            className="px-2 py-2 my-2"
          />

          <label>Email:</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="px-2 py-2 my-2"
          />

          <label>Message:</label>
          <textarea
            rows={4}
            placeholder="Message"
            className="px-2 py-2 my-2"
          />

          <button type="submit" className="btn btn-primary mt-3 w-25 mx-auto">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
