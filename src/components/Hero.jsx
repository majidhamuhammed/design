import React from "react";
import student from "../assets/images/student.png"



const Hero = () => {
    return (
        <section
            style={{
                backgroundColor: "#FDF3F1",
                padding: "80px 0",
            }}
        >
            <div className="container">
                <div className="row align-items-center">

                    {/* LEFT CONTENT */}
                    <div className="col-lg-6 col-md-6">

                        {/* Welcome text */}
                        <p
                            style={{
                                color: "#7BA66C",
                                fontWeight: "600",
                                fontSize: "15px",
                                marginBottom: "10px",
                            }}
                        >
                            Welcome
                        </p>

                        {/* Main heading */}
                        <h1
                            style={{
                                fontWeight: "700",
                                fontSize: "55px",
                                lineHeight: "1.2",
                                color: "#252B42",
                            }}
                        >
                            Best Learning <br />
                            Opportunities
                        </h1>

                        {/* Subtitle */}
                        <p
                            style={{
                                color: "#737373",
                                maxWidth: "380px",
                                marginTop: "15px",
                            }}
                        >
                            Our goal is to make online  <br />education work for everyone
                        </p>

                        {/* Buttons */}
                        <div className="mt-4 d-flex gap-3">

                            <button
                                className="btn px-4 py-2"
                                style={{
                                    backgroundColor: "#7BA66C",
                                    color: "white",
                                    borderRadius: "6px",
                                    fontWeight: "600",
                                }}
                            >
                                Join Us
                            </button>

                            <button
                                className="btn px-4 py-2"
                                style={{
                                    borderRadius: "6px",
                                    backgroundColor: "#FDF3F1",
                                    border: "1px solid #7BA66C",
                                    color: "#7BA66C",
                                    fontWeight: "600",
                                }}
                            >
                                Learn More
                            </button>

                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="col-lg-6 col-md-6 d-flex justify-content-end align-items-end p-0 m-0">
                        <img
                            src={student}
                            alt="Hero Student"
                            className="img-fluid"
                            style={{
                                maxHeight: "520px",
                                display: "block",
                            }}
                        />
                    </div>


                </div>
            </div>
        </section>
    );
};

export default Hero;
