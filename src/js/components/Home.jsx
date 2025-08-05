import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

import Navbar from "./Navbar"; 
import CardGroups from "./CardGroup";
import Jumbotron from "./Jumbotron";
import Footer from "./Footer";

//create your first component
const Home = () => {
	return (
		<div className="container-fluid p-0 m-0">
			<Navbar/>
			<Jumbotron/>
			<CardGroups/> 
			<Footer/>
		</div>
	);		
};



export default Home;