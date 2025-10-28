import React from "react";
import "../App.css";

function Square(props) {
    const cls = `btn-square ${props.value === "X" ? "player-x" : props.value === "O" ? "player-o" : ""}`;
    return (
        <button className={cls} onClick={props.onClick}>
            {props.value}
        </button>
    );
}

export default Square;