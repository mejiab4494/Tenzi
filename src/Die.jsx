import { useEffect, useState } from "react";

export default function Die({ value, isHeld, hold }) {

    const [isRolling, setIsRolling] = useState(false);

    // Runs whenever the value changes
    useEffect(() => {
        if (!isHeld) {
            setIsRolling(true);
            const timer = setTimeout(() => setIsRolling(false), 300); // match CSS duration
            return () => clearTimeout(timer);
        }
    }, [value, isHeld]);

    const styles = {
        backgroundColor: isHeld ? "#59E391" : "white"
    };

    const pipPositions = {
        1: [[50, 50]],
        2: [[25, 25], [75, 75]],
        3: [[25, 25], [50, 50], [75, 75]],
        4: [[25, 25], [75, 25], [25, 75], [75, 75]],
        5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]],
        6: [[25, 25], [75, 25], [25, 50], [75, 50], [25, 75], [75, 75]],
    };

    return (
        <button
            className={`die ${isRolling ? "rolling" : ""}`}
            style={styles}
            onClick={hold}
            aria-pressed={isHeld}
            aria-label={`Die showing ${value}, ${isHeld ? "held" : "not held"}`}
        >
            <div className="pip-wrapper">
                {pipPositions[value].map((pos, i) => (
                    <span
                        key={i}
                        className="pip"
                        style={{
                            top: `${pos[1]}%`,
                            left: `${pos[0]}%`
                        }}
                    />
                ))}
            </div>
        </button>
    );
}