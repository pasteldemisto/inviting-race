import { Link } from "react-router-dom"

function About(){
    return (
        <div>
            <h1>Sobre</h1>
            <p>Essa é a página sobre</p>
            <Link to="/">Ir para Home</Link>
        </div>
    )
}

export default About