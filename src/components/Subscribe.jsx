import React, { useState } from "react";

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubscribe = () => {
    setErrorMsg("");
    setSuccessMsg("");

    if (!email) {
      setErrorMsg("Please enter your email address.");
      return;
    }

    if (!emailRegex.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    // Success
    setSuccessMsg("Successfully subscribed!");
    setEmail("");

    setTimeout(() => setSuccessMsg(""), 3000);
  };

  return (
    <section
      style={{
        backgroundColor: "#FDF3F1",
        padding: "120px 0",
        textAlign: "center",
      }}
    >
      <div className="container">

        {/* Subtitle */}
        <p
          style={{
            color: "#7BA66C",
            fontWeight: "600",
            fontSize: "14px",
            marginBottom: "5px",
          }}
        >
          Newsletter
        </p>

        {/* Heading */}
        <h2
          style={{
            fontWeight: "700",
            color: "#252B42",
            marginBottom: "10px",
          }}
        >
          Watch our Courses
        </h2>

        {/* Description */}
        <p
          style={{
            color: "#737373",
            maxWidth: "600px",
            margin: "0 auto 40px auto",
            lineHeight: "1.6",
          }}
        >
          Problems trying to resolve the conflict between
          <br />
          the two major realms of Classical physics: Newtonian mechanics
        </p>

        {/* Email Input Row */}
        <div
          style={{
            display: "flex",
            maxWidth: "650px",
            margin: "0 auto",
          }}
        >
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              flex: 1,
              padding: "15px 20px",
              border: errorMsg ? "1px solid #ff4d4d" : "none",
              outline: "none",
              backgroundColor: "#ffffff",
              fontSize: "15px",
              borderTopLeftRadius: "6px",
              borderBottomLeftRadius: "6px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          />

          <button
            onClick={handleSubscribe}
            style={{
              padding: "15px 35px",
              backgroundColor: "#7BA66C",
              color: "#fff",
              fontWeight: "600",
              fontSize: "15px",
              border: "none",
              borderTopRightRadius: "6px",
              borderBottomRightRadius: "6px",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Subscribe
          </button>
        </div>

        {/* Error or Success Message */}
        {(errorMsg || successMsg) && (
          <p
            style={{
              marginTop: "10px",
              color: errorMsg ? "#ff4d4d" : "#7BA66C",
              fontWeight: "600",
              transition: "0.3s ease",
            }}
          >
            {errorMsg || successMsg}
          </p>
        )}

      </div>
    </section>
  );
};

export default Subscribe;
