import { NavLink, useRouteError } from "react-router-dom";

function Errorpage() {
    const error =useRouteError();
    console.log(error);
    
    return ( 
        <div>
        <h1>error page</h1>
        
        <NavLink to="/"><button>go home</button></NavLink>
        </div>
     );
}

export default Errorpage;