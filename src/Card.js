function Card(props) {
    return (
        <div className="card">
            <h1>this cards value is {props.num}</h1>
            <p>this card is {props.num > 50 ? "high" : "low"}</p>
        </div>
    );
}

export default Card;