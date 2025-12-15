import Button from './components/Button/Button'
import Header from './components/Header'
import WayToTeach from './components/wayToTeach'
import { useState } from 'react'
import { data, differenses } from './data'

export default function App() {
    const [content, setContent] = useState('put the button')

    function handleClick(type) {
        setContent(type)
    }

    return (
        <>
            <Header />
            <main>
                <section>
                    <h1>way to learn</h1>

                    <ul>
                        <WayToTeach {...data[0]} />
                        <WayToTeach {...data[1]} />
                        <WayToTeach {...data[2]} />
                    </ul>
                </section>
                <section>
                    <h3>important title</h3>
                    <Button onClick={() => handleClick('1')}>Button 1</Button>
                    <Button onClick={() => handleClick('2')}>Button 2</Button>
                    <Button onClick={() => handleClick('3')}>Button 3</Button>

                    <p>{differenses[content]}</p>
                </section>
            </main>
        </>
    )
}

App
