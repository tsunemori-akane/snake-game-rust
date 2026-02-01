// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { useEffect, useState } from "react";
import "./App.css";
import { getWasmResult } from "./wasm_handle";

function App() {
  const [data, setData] = useState<null | string | number>(null);
  useEffect(() => {
    const fetchData = async () => {
      const result = await getWasmResult();
      setData(result);
    };
    fetchData();
  }, []);
  return (
    <div>
      <p>hello world</p>
      <p>{data}</p>
    </div>
  );
}

export default App;
