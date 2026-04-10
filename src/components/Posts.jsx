import { use } from "react";


const Posts = ({postPromise}) => {
    const posts = use(postPromise);
    console.log(posts)

    return (
        <div>
            <h2>Posts: {posts.length}</h2>
        </div>
    );
};

export default Posts;