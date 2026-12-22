import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Post() {

    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("https://dummyjson.com/posts")
            .then((res) => res.json())
            .then((data) => setPosts(data.posts))
    }, []);

    const onViewDetail = (id) => {
        // console.log(id);
        navigate("/posts/" + id);
    };

  return (
    <div>
        <h2>
            List blog of Posts
        </h2>

        { posts.map((e, i) => {
            return (
                <div key={i}>
                    <h3>{e.title}</h3>
                    <p>{e.body}</p>
                    <button onClick={() => onViewDetail(e.id)}>View Detail</button>
                    <hr/>
                </div>
            )
        })}
    </div>
  )
}

export default Post