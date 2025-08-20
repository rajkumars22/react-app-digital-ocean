import { useState } from "react";
import "./App.css"; 
function App() {
  const [count, setCount] = useState(0);
 
  return (
    <>
      {/* <TilesContactPage /> */}
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div> */}
      <h1>Application</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>

        <a
          href="https://wa.me/9123527635?text=Hello%20I%20want%20more%20info"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i
            className="fa-brands fa-whatsapp"
            style={{ color: "green", fontSize: "24px" }}
          ></i>
           WhatsApp
        </a>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
