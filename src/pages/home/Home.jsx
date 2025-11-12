import React from "react";
import "./Home.scss";
// import Navbar from "../../components/navbar/Navbar.jsx";
import Sidebar from "../../components/sidebar/Sidebar.jsx";
import Navbar from "../../components/navbar/Navbar.jsx";

const Home = () => {
    return(
        <div className="home">
            {/* <Navbar/> */}
            <Sidebar/>
            <div className="homeContainer">
                <Navbar/>
                home container
            </div>
        </div>
    )
}
export default Home;