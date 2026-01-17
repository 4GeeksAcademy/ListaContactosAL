import { useState } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";

export const Home = () => {

  const {store, dispatch} =useGlobalReducer()
  const [list, setList] = useState([
	{name: "Alexander", id: 10},
	{name: "Lucia", id: 15},
	{name: "Carmen", id: 204}
  ])
	return (
		<div className="text-center mt-5">
			<h1>Hello Rigo!!</h1>
			<p>
				<img src={rigoImageUrl} />
			</p>
			<Link to={"/create"}>
			<button class="btn tbn-success">
				Crear Usuario
			</button>
			</Link>

			<ol>{
			list.map((e)=>{
				return(

                    <li>
						<Link to={`/profile/${e.id}`}>
						{e.name}
						</Link>
						</li>
				)
			})
		 }</ol>
         
			
		</div>
	);
}; 