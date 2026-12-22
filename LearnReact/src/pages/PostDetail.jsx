import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

function PostDetail() {

    const { id } = useParams();
    const [post, setPost] = useState({});

    useEffect(() => {
        fetch("https://dummyjson.com/posts/" + id)
            .then((res) => res.json())
            .then((data) => setPost(data));
    }, []);

  return (
    <div>
        <h2>{post.title}</h2>
        <h5>{post.body}</h5>
    </div>
  )
}

export default PostDetail