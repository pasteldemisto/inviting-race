import { useState } from "react";

function LikeButton() {

    const [likes, setLikes] = useState(0)

    return (
        <div>
            <button onClick={() => setLikes(likes + 1)}>
                Curtir
            </button>
            <h2>Curtidas: {likes}</h2>
        </div>
    )
}

export default LikeButton