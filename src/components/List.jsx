import Items from "./Items";
export default function List({children, flexDirection}) {
    return (
        <ul className={`m-0 flex list-none justify-center gap-3 p-0 ${flexDirection || ''}`}>
            {children}
        </ul>
    );
}

List.Items = Items