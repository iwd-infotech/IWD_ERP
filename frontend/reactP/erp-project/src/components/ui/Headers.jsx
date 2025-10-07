import { NavLink } from "react-router-dom";

function Headers() {
    return <header>
        <div className="container">
            <div className="grid navbar-grid">
                <div className="logo">
                    <NavLink to="/">
                    <h1>ERPPROJECT</h1>
                    </NavLink>
         </div>
         <nav>
            <ul>
                <li>
                    <NavLink to="/">home</NavLink>
                </li>
                <li>
                    <NavLink to="/about">About</NavLink>
                </li>
                <li>
                    <NavLink to="/login">Login/signup</NavLink>
                </li>
                <li>
                    <NavLink to="/contact">contact</NavLink>
                </li>

            </ul>
         </nav>

        </div>
        </div>
    </header>
        
    
}

export default Headers;