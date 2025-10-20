function Footer() {
    return (
        <>
            <footer className="text-white pt-5 pb-3" style={{ background: "#FF1493" }}>
                <div className="container-fluid  d-flex justify-content-center">
                    <img src="./public/pp.png" alt="" className="img-fluid m-3 p-3"  style={{ width: "30rem", height: "auto" }}/>
                </div>
                <div className="text-center">
                    &copy; {new Date().getFullYear()} Freeeze Delight. All rights reserved.
                </div>



        </footer >
        </>
    )
} export default Footer