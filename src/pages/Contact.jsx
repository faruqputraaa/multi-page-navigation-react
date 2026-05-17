import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();

  return (
    <section>
      <h1>Contact Page</h1>

      <button onClick={() => navigate("/")}>
        Kembali ke Home
      </button>
    </section>
  );
}

export default Contact;