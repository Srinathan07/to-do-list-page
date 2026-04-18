import { useState } from "react"

export default function Home() {

    const [userName, setUserName] = useState()
    const [showName, setShowName] = useState("enter name")

    function changeName(e) {
        setUserName(e.target.value)
    }

    function handleShowName() {
        setShowName(userName)
    }


    return (
        <>
            <input
                type="text"
                placeholder="enter your name"
                className="border border-gray-200 p-1 px-2 rounded-md outline-0 "
                onChange={changeName}
            />
            <button type="button" onClick={handleShowName}>Show the name</button>
            <h2>{showName}</h2>
        </>
    )
}