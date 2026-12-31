import { useState } from "react";

const State = () => {
  const [showHello, setShowHello] = useState(false);

  return (
    <div className="flex justify-center items-center w-full flex-col">
      <button onClick={() => {setShowHello(!showHello)}}>
        {showHello ? "Hide" : "Show"}
      </button>
      {showHello && <h1 className="font-black text-2xl">Hello World!</h1>}
    </div>
  );
}

export default State