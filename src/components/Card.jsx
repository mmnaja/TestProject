function Card(props) {
    return (
        <div className="app">
            <div className="card">
                <img cla    ssName="image" src={props.uri} alt="Vite Logo" />
                <h1>Hello {props.uni}</h1>
                <h3>Welcome to react</h3>
            </div>
        </div>
    );
}

export default Card;