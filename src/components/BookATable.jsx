function BookATable() {
    return (
        <div className="bookcontainer">
            <h2>Book A Table</h2>
            <div className="book">
                <form action="">
                    <input type="text" placeholder="Your Name" />
                    <input type="text" placeholder="Phone Number" />
                    <input type="email" placeholder="Your Email" />
                    <select>
                        <option value="">How Many persons</option>
                        <option value="">1</option>
                        <option value="">2</option>
                        <option value="">3</option>
                    </select>
                    <input type="date" />
                    <button>Book Now</button>
                </form>

            </div>
        </div>
    )
}

export default BookATable;