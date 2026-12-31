import { useState, useEffect } from "react"

const Effect = () => {
    const [note, setNote] = useState("")
    
    // const [note, setNote] = useState(() => localStorage.getItem("draft_note") || "")
    
    // useEffect(() => {
        //     localStorage.setItem("draft_note", note);
        // }, [note])
        
    const handleChange = (e) => {
        const nextValue = e.target.value;
        setNote(nextValue);

        localStorage.setItem("draft_note", nextValue);
    }
    
    const clearNote = () => setNote("");

    return (
        <div>
            <textarea value={note} onChange={handleChange} />
            <button onClick={clearNote}>Clear</button>
        </div>
    )
}
export default Effect;