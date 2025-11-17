import React from "react";

const Packages = () => {
  return (
    <section
      style={{
        padding: "80px 0",
        backgroundColor: "#FFFFFF",
      }}
    >
      <div className="container">
        <div className="row align-items-start">

          {/* LEFT CONTENT */}
          <div className="col-lg-5 col-md-6 mb-5">

            {/* Red line */}
            <div
              style={{
                width: "60px",
                height: "6px",
                backgroundColor: "#A01A10",
                
                marginBottom: "20px",
              }}
            ></div>

            {/* Heading */}
            <h2
              style={{
                fontWeight: "700",
                fontSize: "42px",
                color: "#252B42",
                marginBottom: "20px",
              }}
            >
              Approdable Packages
            </h2>

            {/* Subtitle */}
            <p
              style={{
                color: "#737373",
                maxWidth: "380px",
                marginBottom: "20px",
              }}
            >
              Problems trying to resolve the conflict between the two major
              realms of Classical physics: Newtonian mechanics
            </p>

            {/* Learn More WITH HOVER ANIMATION */}
            <a
              href="#"
              style={{
                color: "#7BA66C",
                fontWeight: "600",
                fontSize: "15px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                transition: "0.3s ease",
              }}
              onMouseEnter={(e) => {
                const arrow = e.currentTarget.querySelector(".arrow");
                arrow.style.transform = "translateX(5px)";
              }}
              onMouseLeave={(e) => {
                const arrow = e.currentTarget.querySelector(".arrow");
                arrow.style.transform = "translateX(0px)";
              }}
            >
              Learn More{" "}
              <span
                className="arrow"
                style={{
                  fontSize: "18px",
                  display: "inline-block",
                  transition: "0.3s ease",
                }}
              >
                &gt;
              </span>
            </a>
          </div>

          {/* RIGHT CARDS */}
          <div className="col-lg-7 col-md-6">
            <div className="row g-4">

              {/* Card 1 */}
              <div className="col-md-6">
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    padding: "40px 25px",
                    borderRadius: "10px",
                    boxShadow: "0px 4px 20px rgba(0,0,0,0.07)",
                  }}
                >
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      backgroundColor: "#7BA66C",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "20px",
                    }}
                  >
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                      alt="Teacher Icon"
                      style={{ width: "32px", filter: "brightness(0) invert(1)" }}
                    />
                  </div>

                  <h4
                    style={{
                      fontWeight: "700",
                      fontSize: "18px",
                      marginBottom: "5px",
                    }}
                  >
                    Certified Teacher
                  </h4>

                  <div
                    style={{
                      width: "45px",
                      height: "3px",
                      backgroundColor: "#A01A10",
                      
                      margin: "20px 0",
                    }}
                  ></div>

                  <p style={{ color: "#737373", fontSize: "14px" }}>
                    The gradual <br />accumulation of <br /> information about
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="col-md-6">
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    padding: "40px 25px",
                    borderRadius: "10px",
                    boxShadow: "0px 4px 20px rgba(0,0,0,0.07)",
                  }}
                >
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      backgroundColor: "#7BA66C",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "20px",
                    }}
                  >
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/875/875510.png"
                      alt="Instruction Icon"
                      style={{ width: "32px", filter: "brightness(0) invert(1)" }}
                    />
                  </div>

                  <h4
                    style={{
                      fontWeight: "700",
                      fontSize: "18px",
                      marginBottom: "5px",
                    }}
                  >
                    Expert Instruction
                  </h4>

                  <div
                    style={{
                      width: "45px",
                      height: "3px",
                      backgroundColor: "#A01A10",
                     
                      margin: "20px 0",
                    }}
                  ></div>

                  <p style={{ color: "#737373", fontSize: "14px" }}>
                    The gradual <br />accumulation of <br /> information about
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Packages;
