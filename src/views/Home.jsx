import { useState } from "react";
import Header from '../components/Header'
import List from '../components/List'
import Hero from '../components/hero'
import Main from '../components/Main'

export default function Home() {
  // list
  const listItems = ['Meta', 'Netflix', 'Airbnb'];
  const [count, setCounter] = useState(0)
  // counter
  const addCounter = () => {
    setCounter((prev) => prev + 1)
  }
  const subCounter = () => {
    setCounter((prev) => prev - 1)
  }
  // form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cards, setCards] = useState([]);

  const handleName = (e) => {
    setName(e.target.value);
  };

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newCard = {
      name,
      email,
    };

    setCards((prev) => [...prev, newCard]);

    setName('');
    setEmail('');
  };
  return (
    <>
      <Hero />
      <Header />
      <div className="my-8">
        <List>
          <li className="px-4 py-2 font-semibold color-a">Tecnologia scelta da:</li>
          {listItems.map((item, index) => (
            <List.Items key={index}>{item}</List.Items>
          ))}
        </List>
      </div>
      <Main>

        <Main.Section className="mb-8">

          <div className="w-full">
            <h2 className="mb-2 text-[2rem] leading-[1.2] crimson-text-bold">Prova alcune delle funzionalità dei componenti React</h2>
          </div>
          <div className="w-full md:w-1/2">
            <Main.Section.Counter>
              <h4 className="mb-2 text-2xl leading-[1.2] crimson-text-bold">Counter: {count}</h4>
              <div className="grid gap-2">
                <Main.Section.Counter.Button bg="bg-a" onClick={() => addCounter(count)}>Add</Main.Section.Counter.Button>
                <Main.Section.Counter.Button bg="bg-s" onClick={() => subCounter(count)}>Subtract</Main.Section.Counter.Button>
              </div>
            </Main.Section.Counter>
          </div>
        </Main.Section>

        <hr className="my-8" />

        <Main.Section className="mb-4">

          <div className="w-full">
            <Main.Section.Form onSubmit={handleSubmit}>

              <div className="mb-4 grid justify-items-center gap-5">
                <div className="w-full text-left md:w-8/12">
                  <label className="label-style mb-2 block" htmlFor='name'>Name:</label>
                  <Main.Section.Form.Input value={name}
                    type='text'
                    id='name'
                    onChange={handleName} />
                </div>

                <div className="w-full text-left md:w-8/12">
                  <label className="label-style mb-2 block" htmlFor='email'>Email:</label>
                  <Main.Section.Form.Input value={email}
                    type='email'
                    id='email'
                    onChange={handleEmail} />
                </div>

                <div className="w-full text-center">
                  <Main.Section.Form.Button bg='bg-s'>Submit</Main.Section.Form.Button>
                </div>
              </div>

            </Main.Section.Form>

            <Main.Section.Card>
              <div className="my-3 grid grid-cols-1 gap-4 md:grid-cols-3">
                {cards.map((card) => (
                  <div key={card.email}>
                    <div className="rounded border border-black/10">

                      <div className="p-4">
                        <h3 className="mb-2 text-[1.75rem] leading-[1.2] crimson-text-bold">{card.name}</h3>
                        <p>{card.email}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Main.Section.Card>
          </div>

        </Main.Section>

        <Main.Section>
          <Main.Section.LoadingData />
        </Main.Section>

      </Main>
    </>
  )
}