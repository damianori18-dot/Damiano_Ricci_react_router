import Section from "./Section"

export default function Main({children}) {
    return (
        <>
            <main className="mx-auto w-full px-3 sm:max-w-135 md:max-w-180 lg:max-w-240 xl:max-w-285 2xl:max-w-330">
                {children}
            </main>
        </>
    )
}

Main.Section = Section