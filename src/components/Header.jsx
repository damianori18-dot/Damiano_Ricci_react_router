export default function Header() {
    return (
        <header className="mx-auto w-full px-3 sm:max-w-135 md:max-w-180 lg:max-w-240 xl:max-w-285 2xl:max-w-330">
            <div className="header -mx-3 flex items-center">
                <div className="w-5/12 pl-12">
                    <h1 className="mb-2 text-[2.5rem] leading-[1.2] crimson-text-bold color-p">React</h1>
                    <p className="color-p">React è una libreria JavaScript open-source sviluppata da Meta,
                        progettata per costruire interfacce utente moderne,
                        veloci e interattive per il web. È uno degli strumenti più diffusi al mondo per lo sviluppo front-end,
                        ideale per creare applicazioni a pagina singola.
                    </p>
                </div>
            </div>
        </header>
    );
}