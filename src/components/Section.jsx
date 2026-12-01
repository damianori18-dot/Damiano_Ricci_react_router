import Card from "./Card"
import Counter from "./counter"
import Form from "./form"
import LoadingData from "./loadingData"

export default function Section({ children, className = "" }) {
    return (
        <>
            <section className={`flex flex-wrap justify-center gap-3 text-center ${className}`}>
                {children}
            </section>
        </>
    )
}

Section.Counter = Counter
Section.Form = Form
Section.Card = Card
Section.LoadingData = LoadingData