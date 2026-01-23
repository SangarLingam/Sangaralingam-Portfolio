import profilephoto from "./images/image5.png";
import { Container, Image } from "react-bootstrap";

function Profile() {
  return (
    <section
      id="Profile"
      style={{
        background: "linear-gradient(135deg, #020024, #090979, #00d4ff)",
        padding: "80px 0"
      }}
    >
      <Container className="text-center">
        <h1
          style={{
            color: "#00eaff",
            textDecoration: "underline",
            marginBottom: "3rem",
            letterSpacing: "1px"
          }}
        >
          <strong>Profile</strong>
        </h1>

        <div data-aos="zoom-out" data-aos-duration="1500">
          <Image
            src={profilephoto}
            roundedCircle
            fluid
            alt="Sangaralingam D"
            style={{
              width: "200px",
              height: "200px",
              border: "4px solid rgba(255,255,255,0.35)",
              padding: "6px",
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(8px)",
              marginBottom: "1.5rem",
              boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
            }}
          />
        </div>

        <h3
          style={{
            color: "#ffffff",
            fontWeight: "600",
            marginBottom: "1rem"
          }}
        >
          Sangaralingam D
        </h3>

        <p
          style={{
            color: "#e0f2fe",
            maxWidth: "800px",
            margin: "0 auto",
            fontSize: "1.05rem",
            lineHeight: "1.8"
          }}
        >
          A full-stack developer with two years of professional experience
          specializing in web development, project management, Agile
          methodology, and quality assurance testing. Adept at coordinating
          effectively with development teams, clients, and non-technical
          stakeholders to execute complex web development projects.
        </p>
      </Container>
    </section>
  );
}

export default Profile;
