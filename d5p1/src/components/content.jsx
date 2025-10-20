

function Content() {
    return (
        <>
            <div className="container-fluid bg-body-secondary d-flex justify-content-center align-items-center ">
                {/* Text Section */}
                <div className="text-center m-3">
                    <h2>New Product</h2>
                    <h3 style={{ color: "#FF1493" }}>The Twist of Healty Yogurt</h3>
                    <p>This is a random text used to declare that this is a template</p>
                </div>

                {/* Image Section */}
                <div>
                    <img
                        src="https://sample-website-pi.vercel.app/images/yogurt.jpg"
                        alt=""
                        className="img-fluid"
                        style={{ maxWidth: "300px" }}
                    />
                </div>
            </div>

        </>
    )

} export default Content