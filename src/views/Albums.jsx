import useFetch from "../hooks/useFetch"
import { useState } from "react"

export default function Albums() {
    const [url, setUrl] = useState()
    const data = useFetch(url, url)

    return (
        <>
            <button className="btn btn-soft btn-info" onClick={() => setUrl('https://jsonplaceholder.typicode.com/albums')}>Albums</button>
            <button className="btn btn-soft btn-success" onClick={() => setUrl('https://jsonplaceholder.typicode.com/comments')}>Comments</button>
            <ul>
                {data && data.map((dato) =>
                    <li key={dato.id}>{dato.title || dato.body}</li>
                )}
            </ul>
        </>
    )
}