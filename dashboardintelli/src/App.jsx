import { useState } from "react";
import Sidebar from "./components/Sidebar";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");

  function renderPage() {
    switch (page) {
      case "dashboard":
        return <h1>Dashboard</h1>;

      case "analytics":
        return <h1>Analytics </h1>;

      case "settings":
        return <h1>Settings </h1>;

      default:
        return <h1>Dashboar</h1>;
    }
  }

  return (
    <div className="app">
      <Sidebar setPage={setPage} page={page} />

      <div className="content">{renderPage()}</div>
    </div>
  );
}

export default App;