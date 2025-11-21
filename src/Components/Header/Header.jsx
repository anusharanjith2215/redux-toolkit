import React, { useContext } from "react"
import "./Header.css"

function Header() {

    const count = useContext((globalState)=> globalState.counterSlice.value);
    return (
        <>
           <div className="header-container">
                <div>logo</div>
                <div>Home</div>
                <div>Contact</div>
                <div>{count}</div>
           </div>
        </>
    )

}

export default Header;