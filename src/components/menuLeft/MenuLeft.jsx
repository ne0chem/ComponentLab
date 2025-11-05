import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./MenuLeft.css";

export default function MenuLeft() {
  const location = useLocation();
  const menuItems = [
    { id: 1, name: "YOP - валидация", path: "/libraries/yop-validation" },
    {
      id: 2,
      name: "WOW - анимация",
      path: "/libraries/wow-animation",
    },
  ];

  return (
    <div className="left__menu">
      <p className="menu__header">Библиотеки React</p>
      <ul className="menu__bibliotec">
        {menuItems.map((item) => (
          <li
            key={item.id}
            className={location.pathname === item.path ? "active" : ""}
          >
            <Link to={item.path}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
