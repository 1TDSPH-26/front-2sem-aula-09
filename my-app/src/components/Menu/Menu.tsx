import { Link } from "react-router";

export default function Menu() {

    return (
            <nav >
                <ul className="menu-1 w-screen flex justify-around">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/produtos">Produtos</Link></li>
                </ul>
            </nav>
    )
}