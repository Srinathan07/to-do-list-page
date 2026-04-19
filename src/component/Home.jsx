import { useState } from "react"

export default function Home() {

    const [userName, setUserName] = useState("")
    const [nameList, setNameList] = useState([])

    function changeName(e) {
        setUserName(e.target.value)
    }

    function handleShowName() {
        if (userName.trim() === "") return

        setNameList([...nameList, userName])
        setUserName("")
    }

    function handleDelete(indexToDelete) {
        setNameList(nameList.filter((_, i) => i !== indexToDelete))
    }

    return (
        <>
            <input
                type="text"
                placeholder="enter your name"
                value={userName}
                onChange={changeName}
                className="border border-gray-200 p-1 px-2 rounded-md outline-0"
            />

            <button onClick={handleShowName} className="ml-5">
                show the name
            </button>

            <div className="mt-4 space-y-1">
                {nameList.map((name, index) => (
                    <div key={index} className="flex items-center gap-2">
                        
                        <span>{name}</span>

                
                        <button
                            onClick={() => handleDelete(index)}
                            className="text-gray-400 hover:text-gray-700 text-sm font-semibold ">
                               X
                        </button>

                    </div>
                ))}
            </div>
        </>
    )
}