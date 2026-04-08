import React from "react";

const Key = () => {
    const colors = ["red", "blue", "green"];
    return (
        <ul>
            {colors.map((color, i) => <li key={i}>{color}</li>)}
        </ul>
    );
};

export default Key;