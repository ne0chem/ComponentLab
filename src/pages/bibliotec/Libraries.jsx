import React from "react";
import { Routes, Route } from "react-router-dom";
import MenuLeft from "../../components/menuLeft/MenuLeft";
import styles from "./YOP/YOP.module.css";
import "./style.css";
import { Link } from "react-router-dom";

// Импортируем компоненты для каждой библиотеки
import YOP from "./YOP/YOP";
import WOW from "./WOW/WOW";

export default function Libraries() {
  return (
    <div className="container">
      <div className={styles.container}>
        <MenuLeft />
        <div className={styles.container__osn1}>
          <Routes>
            <Route path="yop-validation" element={<YOP />} />
            <Route path="wow-animation" element={<WOW />} />
            <Route path="" element={<DefaultLibraryPage />} />{" "}
          </Routes>
        </div>
      </div>
    </div>
  );
}

// Компонент по умолчанию для /libraries
function DefaultLibraryPage() {
  return (
    <div className="default-page animate__animated animate__bounce">
      <h1 className="page__title">
        Библиотеки, которые делают разработку эффективнее
      </h1>
      <div className="page__info">
        <div className="info">
          <div className="ifo__top-left">
            <p className={styles.text__dop}>
              Добро пожаловать в мой curated-список полезных библиотек! Здесь я
              собрала инструменты, которые регулярно использую в своих проектах
              или просто считаю гениальными решениями. Каждая из этих библиотек
              прошла проверку временем и доказала свою ценность в реальных
              задачах.
            </p>

            <p className={styles.text__dop}>
              Для вашего удобства навигация организована двумя способами: через
              левое боковое меню (где библиотеки сгруппированы по категориям) и
              через интерактивные карточки с быстрым доступом к самым популярным
              инструментам. Выбирайте тот вариант, который вам ближе!
            </p>
          </div>
          <div className="info__top-right">
            <div className="info-block"></div>
            <img src="./bibliotec.webp" alt="" />
          </div>
        </div>
        <div className="info__bot">
          <div className="info__bot-right">
            <div className="info-block1"></div>
            <img src="./ymni.png" alt="" />
          </div>
          <div className="info__bot-left">
            <p className={styles.text__dop}>
              По каждой библиотеке вы найдете не только описание её
              возможностей, но и практические примеры использования, инструкции
              по установке, а также личные наблюдения о том, в каких ситуациях
              тот или иной инструмент показывает себя лучше всего.
            </p>

            <p className={styles.text__dop}>
              От начинающего разработчика до опытного инженера — здесь каждый
              найдет что-то полезное для своего tech stack. Приятного изучения и
              не стесняйтесь экспериментировать!
            </p>
          </div>
        </div>
      </div>
      <div className="bibliotec">
        <div className="YOP">
          <h1 className={styles.text}>
            Yup — библиотека для валидации данных в JavaScript/TypeScript.
          </h1>
          <div className="plusi">
            <div className="plusi__info">
              <ul className="plusi__list">
                Ключевые преимущества:
                <li className="plusi__li">Простой и декларативный синтаксис</li>
                <li className="plusi__li">Отличная TypeScript-поддержка</li>
                <li className="plusi__li">Легковесная (менее 10 КБ)</li>
                <li className="plusi__li">
                  Мощные возможности валидации (строки, числа, объекты, массивы)
                </li>
              </ul>
            </div>
            <div className="plusi__info">
              <ul className="plusi__list">
                Почему используют:
                <li className="plusi__li">
                  Идеальна для форм в React-приложениях
                </li>
                <li className="plusi__li">
                  Легко интегрируется с Formik и React Hook Form
                </li>
                <li className="plusi__li">Понятные сообщения об ошибках</li>
                <li className="plusi__li">Минимальная boilerplate-кода</li>
              </ul>
            </div>
          </div>
          <p className={styles.text}>Пример использования:</p>
          <pre className={styles.codeBlock}>
            {`import { object, string, number } from 'yup';

const schema = object({
  name: string().required(),
  age: number().min(18),
  email: string().email()
});`}
          </pre>
          <p className={styles.text}>
            Yup делает валидацию данных предсказуемой и простой в реализации.
          </p>
          <div className="button__section">
            <div className="button__b">
              <Link to="yop-validation" className="button-link">
                Подробнее про Yup
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
