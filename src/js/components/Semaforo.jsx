import React, { useState } from "react";

//create your first component
const Semaforo = () => {
	
	const [color,setColor] = useState("red")

	return (
		<div className="container">
			<div className="barra"></div>
			<div className="base">
					<div 
						onClick={()=>{setColor("rojo")}} className = {"rojo" + (color === "rojo" ? " brillo" : "")}>
					</div>
					<div 
						onClick={()=>{setColor("amarillo")}} className = {"amarillo" + (color === "amarillo" ? " brillo" : "")}>
					</div>
					<div 
						onClick={()=>{setColor("verde")}} className = {"verde" + (color === "verde" ? " brillo" : "")}>	
					</div>
			</div>
		</div>
	);
};

export default Semaforo;