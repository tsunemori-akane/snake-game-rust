// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { useEffect, useState } from "react";
import "./App.css";
import __wbg_init, { greet } from "snake_game";

function App() {
  const [data, setData] = useState<null | string | number>(null);

  useEffect(() => {
    __wbg_init().then((_) => {
      greet("Alexsandra");
      setData("Alexsandra Plankevich");
    });
  }, []);
  return (
    <div>
      <p>hello world</p>
      <p>{data}</p>
    </div>
  );
}

export default App;
