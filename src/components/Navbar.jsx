function Navbar() {
    return (
        <div className="header_section">
            <nav className="navbar container">
                <a href="#" className="logo">Feane</a>
                <ul className="nav_links">
                    <li><a href="#" className="active">HOME</a></li>
                    <li><a href="#">MENU</a></li>
                    <li><a href="#">ABOUT</a></li>
                    <li><a href="#">BOOK TABLE</a></li>
                </ul>
                <div className="user_option">
                    <a href="#"><i className="fa fa-user"></i></a>
                    <a href="#"><i className="fa fa-shopping-cart"></i></a>
                    <form className="form-inline">
                        <button className="search_btn" type="submit">
                            <i className="fa fa-search"></i>
                        </button>
                    </form>
                    <a href="#" className="order_online">Order Online</a>
                </div>
            </nav>
        </div>
    );
}

export default Navbar;