import React from "react";
import "./App.css";
import Counter from "./count";

function App() {
  return (
    <>
      <div className="page">
        <header className="page__header">
          <p className="page__eyebrow">useState Practice</p>
          <h1 className="page__title">Counter Application</h1>
          <p className="page__subtitle">
            Click the buttons to update the count instantly.
          </p>
        </header>

        <main>
          <Counter />
        </main>
      </div>
    </>
  );
}

export default App;
