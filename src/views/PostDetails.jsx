import { useLoaderData } from "react-router";
export default function PostDetails() {
  const post = useLoaderData();
  return (
    <>
      <div className="mx-auto mt-5 w-full px-3 sm:max-w-135 md:max-w-180 lg:max-w-240 xl:max-w-285 2xl:max-w-330">
        <h1 className="mb-2 text-[2.5rem] leading-[1.2]">Dettagli Post</h1>
        <h2 className="mb-2 text-[2rem] leading-[1.2]">{post.id}</h2>
        <h3 className="mb-2 text-[1.75rem] leading-[1.2]">{post.title}</h3>
        <p>{post.body}</p>
      </div>
    </>
  )
}