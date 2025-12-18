import { useState, useRef, useEffect, useEffectEvent } from "react";
import Die from "./Die";
import { nanoid } from "nanoid"
import Confetti from 'react-confetti'


export default function App() {

    const [dice, setDice] = useState(generateAllNewDice());

    const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
    });

    useEffect(() => {
        function handleResize() {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        }
        
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    }, []);

    const gameWon = dice.every(die => die.isHeld) &&
    dice.every(die => die.value === dice[0].value)

    const newGameButtonRef = useRef(null);

    useEffect(() => {
        if (gameWon && newGameButtonRef.current) {
            newGameButtonRef.current.focus();
        }
    })

    function newGame() {
        setDice(generateAllNewDice);
    }
    

    function generateAllNewDice() {
        return Array.from({ length: 10 }, () => ({
            value: Math.floor(Math.random() * 6) + 1,
            isHeld: false,
            id: nanoid()
        }));
    }

     function rollDice() {
        setDice(prevDice => 
        prevDice.map(die => die.isHeld ? die : {...die, value: Math.ceil(Math.random() * 6)}))
    }

    function hold(id) {
        setDice(prevDice =>
            prevDice.map((die) =>
                die.id === id ? { ...die, isHeld: !die.isHeld } : die
            )
        );
    }

  
     const diceElements = dice.map(dieObj => (
        <Die
            key={dieObj.id}
            id={dieObj.id}
            value={dieObj.value}
            isHeld={dieObj.isHeld}
            hold={() => hold(dieObj.id)}
        />
    ))


    return (
        <main>
            {gameWon && (
                <Confetti
                    width={windowSize.width}
                    height={windowSize.height}
                />
            )}
            <h1 className="title">Tenzi</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
            <div className="dice-container">
                {diceElements}
            </div>

            <button ref={newGameButtonRef} className="rollBtn" onClick={gameWon ? newGame : rollDice}>
                {gameWon ? "New Game" : "Roll"}
            </button>
        </main>
    );
}
