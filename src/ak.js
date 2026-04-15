import React, { useState } from "react";
import "./App.css";

import Portfolio from "./Portfolio";
import Home from "./Home";
import Clock from "./Clock";
import Stopwatch from "./Stopwatch";
import Timer from "./Timer";
import Alarm from "./Alarm";
import Counter from "./Counter";
import Palindrome from "./Palindrome";
import Login from "./Login";
import Light from "./Smartroomlight";
import Toggle from "./Toggle";
import Weather from "./Weather";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="app">

      <h1 className="title">Ankit's Dashboard</h1>

      {/* BUTTONS */}
      <div className="nav">
        <button onClick={() => setPage("Portfolio")}>Portfolio</button>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("clock")}>Clock</button>
        <button onClick={() => setPage("stopwatch")}>Stopwatch</button>
        <button onClick={() => setPage("timer")}>Timer</button>
        <button onClick={() => setPage("alarm")}>Alarm</button>
        <button onClick={() => setPage("counter")}>Counter</button>
        <button onClick={() => setPage("palindrome")}>Palindrome</button>
        <button onClick={() => setPage("login")}>Login</button>
        <button onClick={() => setPage("light")}>Light</button>
        <button onClick={() => setPage("toggle")}>Toggle</button>
        <button onClick={() => setPage("weather")}>Weather</button>
      </div>

      {/* CARD */}
      <div className="card">
        {page === "portfolio" && <Portfolio />}
        {page === "home" && <Home />}
        {page === "clock" && <Clock />}
        {page === "stopwatch" && <Stopwatch />}
        {page === "timer" && <Timer />}
        {page === "alarm" && <Alarm />}
        {page === "counter" && <Counter />}
        {page === "palindrome" && <Palindrome />}
        {page === "login" && <Login />}
        {page === "light" && <Light />}
        {page === "toggle" && <Toggle />}
        {page === "weather" && <Weather />}
      </div>

    </div>
  );
}
