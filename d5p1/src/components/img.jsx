import React from "react";

function Img() {
    return (
        <>
            <div className="container-fluid d-flex justify-content-center align-items-center p-0 m-0">
                <img src="https://sample-website-pi.vercel.app/images/bg-home.jpg" alt="" className="img-fluid position-relative" />


                <div
                    className="bg-warning rounded-circle position-absolute"
                    style={{
                        top: "75%",   // slightly above the red circle
                        left: "60%",  // slightly to the left
                        width: "160px",
                        height: "160px",
                        zIndex: 1,
                    }}
                ></div>
                <div
                    className="bg-danger bg-gradient rounded-circle d-flex justify-content-center align-items-center position-absolute"
                    style={{
                        top: "85%",
                        left: "67%",
                        width: "150px",
                        height: "150px",
                        zIndex: 2,  // on top of yellow
                        opacity:0.8,
                        transform: "translate(-50%, -50%)", // center the circle
                    }}
                >
                    <h1 className="text-white text-center m-0 p-0" style={{ fontSize: "1rem" }}>
                        Freeeze Delight
                    </h1>
                </div>
            </div>



        </>

    )
} export default Img;