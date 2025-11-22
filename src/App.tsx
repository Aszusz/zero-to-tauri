import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import { Button } from "./components/ui/button";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    setGreetMsg(await invoke("greet", { name }));
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <h1 className="text-4xl font-bold">Welcome to Tauri + React</h1>

      <div className="flex gap-8">
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          <img
            src="/vite.svg"
            className="h-24 w-24 hover:drop-shadow-[0_0_2em_#646cffaa]"
            alt="Vite logo"
          />
        </a>
        <a href="https://tauri.app" target="_blank" rel="noreferrer">
          <img
            src="/tauri.svg"
            className="h-24 w-24 hover:drop-shadow-[0_0_2em_#24c8dbaa]"
            alt="Tauri logo"
          />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img
            src={reactLogo}
            className="h-24 w-24 animate-spin hover:drop-shadow-[0_0_2em_#61dafbaa]"
            alt="React logo"
            style={{ animationDuration: "20s" }}
          />
        </a>
      </div>

      <p className="text-gray-600">Click on the Tauri, Vite, and React logos to learn more.</p>

      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          greet();
        }}
      >
        <input
          id="greet-input"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Enter a name..."
          className="rounded border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
        />
        <Button
          type="submit"
          className="rounded bg-blue-500 px-6 py-2 text-white hover:bg-blue-600"
        >
          Greet
        </Button>
      </form>

      {greetMsg && <p className="text-lg font-medium">{greetMsg}</p>}
    </main>
  );
}

export default App;
