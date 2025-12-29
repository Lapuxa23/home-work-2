import { useState } from 'react'
import './Counter.css'
import Message from './Message'

function Counter() {
    const [count, setCount] = useState(0)
    const AGE_LIMIT = 25

    const handleDecrement = () => {
        if (count - 1 < 0) {
            alert('меньше 0 уменьшать нельзя!')
            return
        }
        setCount(count - 1)
    }

    const handleIncrement = () => {
        setCount(count + 1)
    }

    return (
        <div className="counter-container">
            <h1 className="counter-title">Счётчик</h1>

            <div className="counter-wrapper">
                <button
                    className="counter-button decrement"
                    onClick={handleDecrement}
                >
                    −
                </button>

                <div className="counter-display">
                    {count}
                </div>

                <button
                    className="counter-button increment"
                    onClick={handleIncrement}
                >
                    +
                </button>
            </div>

            <Message
                showMessage={count >= AGE_LIMIT}
                messageText={`Больше ${AGE_LIMIT} (вашего возраста) увеличивать нельзя!`}
            />
        </div>
    )
}

export default Counter