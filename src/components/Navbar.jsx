import { Link } from "react-router";
import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext.jsx";
import useScroll from "../hooks/useScroll.js";

export default function Navbar() {
    const { user, logout } = useContext(UserContext);
    const [scrolled, scrollY] = useScroll()
    const [menuOpen, setMenuOpen] = useState(false)

    return (

        <nav ref={scrolled} className={`nav-cus sticky top-0 z-50 p-3 ${scrollY > 0 ? 'nav-scroll' : 'nav-0'}`}>
                <div className="flex w-full items-center justify-between px-3">
                <Link to={'/'} className="color-p crimson-text-bold text-xl no-underline">React</Link>
                <button className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded border border-white/40 lg:hidden" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-controls="navbarNav" aria-expanded={menuOpen} aria-label="Toggle navigation">
                    <span className="h-0.5 w-5 bg-white"></span>
                    <span className="h-0.5 w-5 bg-white"></span>
                    <span className="h-0.5 w-5 bg-white"></span>
                </button>
                <div className={`nav-menu ${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col p-3 lg:static lg:flex lg:flex-1 lg:justify-end lg:p-0`} id="navbarNav">
                    <ul className="m-0 flex list-none flex-col p-0 lg:ml-auto lg:flex-row">
                        <li>
                            <Link to={'/'} className="block px-3 py-2 text-white no-underline" aria-current="page">Home</Link>
                        </li>
                        {(user) && (
                            <li>
                                <Link to={'/posts'} className="block px-3 py-2 text-white no-underline">Posts</Link>
                            </li>
                        )}

                        <li>
                            <Link to={'/albums'} className="block px-3 py-2 text-white no-underline">Albums</Link>
                        </li>

                        <li>
                            <Link to={'/login'} className="block px-3 py-2 text-white no-underline">Login</Link>
                        </li>
                        {(!user) && (
                            <li>
                                <Link to={'/register'} className="block px-3 py-2 text-white no-underline">Register</Link>
                            </li>
                        ) || (
                            <>
                                <li>
                                    <span className="block px-3 py-2 text-white">Ciao {user.name}</span>
                                </li>
                                <li>
                                    <Link to={'/'} className="block px-3 py-2 text-blue-500 no-underline" onClick={()=> logout()}>Logout</Link>
                                </li>
                            </>
                            )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}