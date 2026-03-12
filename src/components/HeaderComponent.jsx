import { Link } from "react-router-dom";
import "./HeaderComponent.css"

export const HeaderComponent = () => {
    return(
    <header>
        <div>
            <h1>PortFolio REACT</h1>
        </div>
        <nav>
            <ul>
                <li>
                    <Link to={"/"}>
                        Home
                    </Link>
                </li>
                <li>
                    <Link to={"/calculator"}>
                        Calculadora
                    </Link>
                </li>
                <li>
                    <Link to={"/notes"}>
                        Notes
                    </Link>
                </li>
            </ul>
        </nav>
    </header>
    );
}

export default HeaderComponent;