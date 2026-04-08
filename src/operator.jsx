import React from "react";

const Operator = () => {
    const isLoggedOut = true;
    return <button>{ isLoggedOut ? "Sign Up" : "Profile"}</button>;
};

export default Operator;