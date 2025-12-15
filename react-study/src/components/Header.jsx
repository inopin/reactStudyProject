import logo from '/vite.svg'
import { useState } from 'react'

export default function Header() {
    const [date, setDate] = useState(new Date())
    setInterval(() => {
        setDate(new Date())
    }, 1000)

    return (
        <header>
            <img
                src={logo}
                alt="logo"
            />
            {/* <h3>header title</h3> */}
            <span>time now: {date.toLocaleTimeString()}</span>
        </header>
    )
}
