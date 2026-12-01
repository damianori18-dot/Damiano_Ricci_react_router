export default function Button({onClick, children, bg}) {
    return (
        <button type="submit" className={`rounded px-3 py-1.5 text-white hover:brightness-90 ${bg}`} onClick={onClick}>{children}</button>
    )
}