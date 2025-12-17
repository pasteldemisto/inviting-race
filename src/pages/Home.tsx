import { useState } from 'react'
import Title from '../components/Title'
import LikeButton from '../components/LikeButton'
import { Link } from 'react-router-dom'

function Home() {
    const [count, setCount] = useState(0)

    return (
        <div>

            <Title text="Projeto Web" />
            <LikeButton/>
            <Link to="/about">Ir para Sobre</Link>

        </div>
    )
}

export default Home