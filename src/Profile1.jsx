import profilephoto from "./images/image5.png";

function Profile() {
  return (
    <section
      className="profilesection container-fluid py-5"
      id="Profile"
      style={{
        background: "linear-gradient(135deg, #020024, #05fffb, #00fff2)"
      }}
    >
      <div className="container text-center">
        <h1
          className="mb-5"
          style={{
            color: "#00eaff",
            textDecoration: "underline",
            letterSpacing: "1px"
          }}
        >
          <strong>Profile</strong>
        </h1>

        <div data-aos="zoom-out" data-aos-duration="1500">
          <img
            src={profilephoto}
            className="profilephoto rounded-circle img-fluid mb-4"
            alt="Sangaralingam D"
            style={{
              width: "200px",
              height: "200px",
              border: "4px solid rgba(255,255,255,0.35)",
              padding: "6px",
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
            }}
          />
        </div>

        <h3
          className="mb-3"
          style={{
            color: "#ffffff",
            fontWeight: "600"
          }}
        >
          Sangaralingam D
        </h3>

        <p
          className="mx-auto"
          style={{
            maxWidth: "800px",
            color: "#000000",
            fontSize: "1.05rem",
            lineHeight: "1.8"
          }}
        >
          A full-stack developer with 1+ years of professional experience
          specializing in web development, project management, Agile
          methodology, and quality assurance testing. Adept at coordinating
          effectively with development teams, clients, and non-technical
          stakeholders to execute complex web development projects.
        </p>
      </div>
    </section>
  );
}

export default Profile;
