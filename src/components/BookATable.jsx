function BookATable() {
  return (
    <section className="book_section">
      <div className="container">
        <div className="heading_container">
          <h2>Book A Table</h2>
        </div>
        <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: "300px" }}>
            <form>
              <input type="text" className="form-control" placeholder="Your Name" />
              <input type="text" className="form-control" placeholder="Phone Number" />
              <input type="email" className="form-control" placeholder="Your Email" />
              <select className="form-control" defaultValue="">
                <option value="" disabled>How many persons?</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
              </select>
              <input type="date" className="form-control" />
              <div className="btn_box">
                <button type="submit">BOOK NOW</button>
              </div>
            </form>
          </div>
          <div style={{ flex: 1, minWidth: "300px" }}>
            <div className="map_container">
              <iframe 
                src="https://www.google.com/maps/embed?..." 
                width="100%" height="100%" style={{border:0}} allowFullScreen="" loading="lazy">
              </iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default BookATable;