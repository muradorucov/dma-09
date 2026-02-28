import { imgs } from "../../data";
import { useState } from "react";

export function Dice() {
  const [item, setItem] = useState(0);
  function change() {
    let number = Math.floor(Math.random() * 6);
    setItem(number);
  }


  return (
    <div>
      {item + 1}
      <img src={imgs[item].url} loading="eager" alt="dice" />
      <button onClick={change}>click</button>
    </div>
  );
}
