export default function Input({onChange, value, id, type}) {
    return (
        <input
            className="input-style block w-full"
            id={id}
            type={type}
            value={value}
            onChange={onChange}
        />
    )
}