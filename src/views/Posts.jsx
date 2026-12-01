import { Link, useLoaderData } from "react-router";
import List from "../components/List";
export default function Posts() {
  const posts = useLoaderData();
  return (
    <>
      <h1 className="mb-2 mt-3 text-center text-[2.5rem] leading-[1.2] crimson-text-bold color-s">Posts</h1>
      <List flexDirection="flex-col mt-3">

        {posts.map((post) => {
          return <List.Items key={post.id}>
            <h3 className="mb-2 text-[1.75rem] leading-[1.2]">{post.title}</h3>
            <Link to={`/posts/${post.id}`}>Maggiori info...</Link>
          </List.Items>
        })}

      </List>
    </>
  )
}