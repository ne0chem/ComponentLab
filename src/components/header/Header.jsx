import { Link, useLocation } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "header__link-active" : "header__link";
  };

  return (
    <header className="header container">
      <div className="header__content">
        <div className="header__left">
          <Link to="/">
            <img src="/logo.png" alt="Мой помощник" />
          </Link>
          <p className="header__text">Мой помощник</p>
        </div>

        <nav className="header__center">
          <Link className={isActive("/")} to="/">
            Главная
          </Link>
          <Link className={isActive("/animations")} to="/animations">
            Анимации
          </Link>
          <Link className={isActive("/libraries")} to="/libraries">
            React Библиотеки
          </Link>
          <Link className={isActive("/components")} to="/components">
            React Компоненты
          </Link>
        </nav>

        <div className="header__right">
          <Link className={isActive("/motivation")} to="/motivation">
            Мотивация
          </Link>
          <img src="/heart.png" alt="Избранное" />
        </div>
      </div>
    </header>
  );
}
