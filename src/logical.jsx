import React from "react";

const Logical = () => {
    const isBeta = true;
    return <div>{isBeta && <p>BETA FEATURE</p>}</div>;
};

export default Logical;