import React, { useContext } from "react"
import "./Header.css"

function Header() {

    const count = useContext((globalState) => globalState.counterSlice.value);
    return (
        <>
            <div className="header-container">
                <p>Logo</p>
                <p>Home</p>
                <p>Contact</p>
                <p>Cart</p>
            </div>
        </>
    )

}

export default Header;