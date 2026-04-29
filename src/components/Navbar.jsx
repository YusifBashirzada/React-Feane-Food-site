function Navbar() {
    return (
        <header>
            <nav className="navbar container">
                <h2 className="logo">Feane</h2>

                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Menu</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Book Table</a></li>
                </ul>

                <div className="icons">
                    <i className="fa-solid fa-user"></i>
                    <i className="fa-solid fa-cart-shopping"></i>
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <div className="btn">
                        <button>Order Online</button>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Navbar;