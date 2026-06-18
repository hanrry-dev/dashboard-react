import "./Sidebar.css";
import { FaHome, FaChartBar, FaCog, FaThLarge } from "react-icons/fa";

export default function Sidebar({ page, setPage }) {
  return (
    <div className="sidebar">
      <div className="top">
        <h2 className="logo">Fasto</h2>
        <button className="new-btn">+ New Project</button>
      </div>

      <ul className="menu">
        <li
          className={page === "dashboard" ? "active" : ""}
          onClick={() => setPage("dashboard")}
        >
          <FaHome /> Dashboard
        </li>

        <li onClick={() => setPage("apps")}>
          <FaThLarge /> Apps
        </li>

        <li onClick={() => setPage("charts")}>
          <FaChartBar /> Charts
        </li>

        <li onClick={() => setPage("settings")}>
          <FaCog /> Settings
        </li>
      </ul>
    </div>
  );
}