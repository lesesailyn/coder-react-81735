import "../css/NavBar.css"
import CartWidget from "./CartWidget.jsx";

const NavBar = ()=>{
    return(
        <nav className="nav-container">
            <a href=""><img className="logo" src="../logo.png" alt="logo" /></a>
            <a href="">Inicio</a>
            <a href="">Moda</a>
            <a href="">Álbums</a>
            <a href="">Promos</a>
            <CartWidget/>
        </nav>
    )
}

export default NavBar