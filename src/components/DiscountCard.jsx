function Discount() {
    return (
        <div className="discountcards">
            <div className="discountcard">
                <div className="discountimage">
                    <img src="/img/discountimg1.jpg" alt="" />
                </div>
                <div className="discountcardinfo">
                    <h4>Tasty Thurs</h4>
                    <p>20 %</p>
                    <button>Order Now</button>
                </div>
            </div>
            <div className="discountcard">
                <div className="discountimage">
                    <img src="/img/discountimg2.jpg" alt="" />
                </div>
                <div className="discountcardinfo">
                    <h4>Tasty Thurs</h4>
                    <p>20 %</p>
                    <button>Order Now</button>
                </div>
            </div>
        </div>
    )
}

export default Discount;