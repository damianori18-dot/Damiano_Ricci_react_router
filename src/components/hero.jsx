import { useState } from "react";
export default function Hero() {
    const [name, setName] = useState('');
    const handleName = (e) => {
        setName(e.target.value);
    };
    return (
        <>
            <div className="w-full py-4">
                <div className="flex flex-wrap">
                    <div className="w-full">
                        <h1 className="mb-2 text-center text-[2.5rem] leading-[1.2] crimson-text-bold color-s">Benvenuto in React {name}!</h1>
                    </div>
                    <div className="w-full">
                        <label className="label-style ms-5">Name:</label>
                        <input className="input-style"
                            type="text"
                            value={name}
                            onChange={handleName}
                        />

                    </div>
                </div>

            </div>

        </>
    );
}