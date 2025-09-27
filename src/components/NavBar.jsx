import "../css/NavBar.css"
import CartWidget from "./CartWidget.jsx";
import { NavLink } from "react-router-dom";

const NavBar = ()=>{
    return(
        <nav className="nav-container">
            <NavLink to="/"><img className="logo" src="../logo.png" alt="logo" /></NavLink>
            <NavLink to="/category/moda">Moda</NavLink>
            <NavLink to="/category/merch">Merch</NavLink>
            <NavLink to="/category/K-Dramas">K-Dramas</NavLink>
            <CartWidget/>
        </nav>
    )
}

export default NavBar