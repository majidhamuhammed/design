import React from "react";

const teamMembers = [
  {
    name: "Julian Jameson",
    role: "Profession",
    img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=600",
  },
  {
    name: "Julian Jameson",
    role: "Profession",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
  },
  {
    name: "Julian Jameson",
    role: "Profession",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
  },
  {
    name: "Julian Jameson",
    role: "Profession",
    img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600",
  },
  // Duplicate to enable smooth carousel looping
  {
    name: "Julian Jameson",
    role: "Profession",
    img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=600",
  },
  {
    name: "Julian Jameson",
    role: "Profession",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
  },
  {
    name: "Julian Jameson",
    role: "Profession",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
  },
  {
    name: "Julian Jameson",
    role: "Profession",
    img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600",
  },
];

const cardStyle = {
  borderRadius: "15px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  overflow: "hidden",
  background: "#fff",
};

const TeamSection = () => {
  return (
    <section style={{ padding: "70px 0" }}>
      <div className="container">

        {/* Section Header */}
        <div style={{ marginBottom: "40px" }}>
          <p style={{ color: "#7BA66C", fontWeight: 600, fontSize: "14px" }}>
            Team
          </p>

          <h2 style={{ fontWeight: "700", color: "#252B42" }}>
            Get Quality Education
          </h2>

          <p style={{ maxWidth: "500px", color: "#737373", marginTop: "10px" }}>
            Problems trying to resolve the conflict between <br /> the two major realms 
            of Classical physics: Newtonian mechanics
          </p>
        </div>

        {/* Multi-Item Carousel */}
        <div
          id="teamCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">

            {/** Chunk array into groups of 4 */}
            {Array.from({ length: Math.ceil(teamMembers.length / 4) }).map(
              (_, groupIndex) => {
                const members = teamMembers.slice(groupIndex * 4, groupIndex * 4 + 4);

                return (
                  <div
                    className={`carousel-item ${groupIndex === 0 ? "active" : ""}`}
                    key={groupIndex}
                  >
                    <div className="row">
                      {members.map((member, index) => (
                        <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={index}>
                          <div style={cardStyle}>
                            
                            {/* Image */}
                            <img
                              src={member.img}
                              alt={member.name}
                              style={{
                                width: "100%",
                                height: "260px",
                                objectFit: "cover",
                              }}
                            />

                            {/* Card Body */}
                            <div style={{ padding: "20px", textAlign: "center" }}>
                              <h6 style={{ fontWeight: 600 }}>{member.name}</h6>
                              <p style={{ color: "#737373", fontSize: "14px" }}>
                                {member.role}
                              </p>

                              {/* Social Icons */}
                              <div
                                style={{
                                  display: "flex",
                                  gap: "18px",
                                  justifyContent: "center",
                                }}
                              >
                                <i
                                  className="bi bi-facebook"
                                  style={{ fontSize: "18px", color: "#7BA66C" }}
                                ></i>
                                <i
                                  className="bi bi-instagram"
                                  style={{ fontSize: "18px", color: "#7BA66C" }}
                                ></i>
                                <i
                                  className="bi bi-twitter"
                                  style={{ fontSize: "18px", color: "#7BA66C" }}
                                ></i>
                              </div>
                            </div>

                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }
            )}

          </div>

          {/* Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#teamCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#teamCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
