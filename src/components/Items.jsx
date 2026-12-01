export default function Items ({children, id}) {
    return (
        <li className="rounded border border-black/10 px-4 py-2" key={id}>
            {children}
        </li>
    )
}