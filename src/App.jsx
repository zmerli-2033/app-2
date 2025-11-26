import "./styles.css";
import React, { useState } from "react";

const diplomes = ["bac", "technicien", "technicien spécialisé", "licence", "master"];
const salutations = "salut";
const nom = "Rami";

export default function App() {
  const [current, setCurrent] = useState(0);

  return (
    <div className="App">
      <h1>{`${salutations} ${nom}`}</h1>
      <ul>
        {diplomes.map((d, i) => {
          // Définir la classe active si l'élément est sélectionné
          let className = current === i ? "class1 active" : "class1";

          return (
            <li
              className={className}
              key={d}
              onClick={() => setCurrent(i)}
            >
              {d}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
