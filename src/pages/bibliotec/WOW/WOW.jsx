import React from "react";
import styles from "./WOW.module.css";
import "./WOW.css";
import useWow from "../../../components/hooks/useWow";
import { useState } from "react";
import AnimatedButton from "./AnimatedButton";

export default function WOW() {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    // Сбрасываем анимацию
    setIsAnimating(false);

    // Запускаем анимацию после небольшой задержки
    setTimeout(() => {
      setIsAnimating(true);
    }, 10);
  };
  // useWow();
  return (
    <div className={styles.container}>
      <div className={styles.container__osn}>
        <section className={styles.info}>
          <h1 className={styles.info__title}>WOW </h1>
          <p className={styles.info__text}>
            это легковесная библиотека, которая анимирует элементы в тот момент,
            когда пользователь прокручивает страницу, и они попадают в зону
            видимости (viewport). Это позволяет создавать так называемые
            "эффекты появления при скролле" (scroll reveal animations). По сути,
            она является надстройкой над другой известной библиотекой анимаций —
            Animate.css. WOW.js отвечает за запуск анимаций в нужный момент (при
            скролле), а Animate.css предоставляет сами стили и ключевые кадры
            (keyframes) для анимаций.
          </p>
        </section>
        <section className={styles.osobennosti}>
          <h1 className={styles.text}>Ключевые особенности :</h1>
          <ul className="info__spisok">
            <li className={styles.text__dop}>
              Простота использования: Для подключения и настройки не требуется
              глубоких знаний JavaScript.
            </li>
            <li className={styles.text__dop}>
              Зависимость от Animate.css: WOW.js сам по себе не создает
              анимации, он лишь запускает готовые классы из Animate.css.
            </li>
            <li className={styles.text__dop}>
              Легковесность: Библиотека имеет небольшой размер.
            </li>
            <li className={styles.text__dop}>
              Настраиваемость: Можно легко изменить такие параметры, как
              задержка, расстояние до элемента для срабатывания и длительность
              анимации.
            </li>
          </ul>
        </section>
        <section className={styles.rabota}>
          <h1 className={styles.text}>Как это работает?</h1>
          <p className={styles.text}>Принцип работы очень прост:</p>
          <ul className="info__spisok">
            <li className={styles.text__dop}>
              Элементу на странице присваивается CSS-класс wow.
            </li>
            <li className={styles.text__dop}>
              К этому же элементу добавляется второй класс из библиотеки
              Animate.css, который определяет тип анимации (например, fadeInUp,
              bounceInLeft, zoomIn).
            </li>
            <li className={styles.text__dop}>
              Изначально WOW.js делает элемент невидимым и применяет к нему
              CSS-свойство visibility: hidden.
            </li>
            <li className={styles.text__dop}>
              Когда пользователь прокручивает страницу, WOW.js отслеживает
              положение элементов с классом wow.
            </li>
            <li className={styles.text__dop}>
              Как только элемент попадает в область видимости браузера, WOW.js
              удаляет свойство visibility: hidden и добавляет к элементу класс
              animated, который и запускает анимацию.
            </li>
          </ul>
        </section>
        <sectiion className={styles.ispoplzivanie}>
          <h1 className={styles.text}>
            Для того, что начать работать c WOW Необходимо установить две
            библиотеки :
          </h1>
          <p className={styles.text}>1. Animate.css (анимации)</p>

          <ul className="text">
            <p className="text__title">Официальный сайт:</p>
            <a href="https://animate.style/">https://animate.style/</a>
          </ul>

          <ul className="text">
            <p className="text__title">Установить библиотеку (React)</p>
            <p className="text__dowload">NPM: npm install animate.css --save</p>
          </ul>
          <p className={styles.text}>2. WOW.js (запуск анимаций при скролле)</p>
          <ul className="text">
            <p className="text__title">
              Официальный репозиторий:{" "}
              <a href="https://github.com/graingert/wow">
                https://github.com/graingert/wow
              </a>{" "}
            </p>
          </ul>
          <ul className="text">
            <p className="text__title">Установить библиотеку (React)</p>
            <p className="text__dowload">NPM: npm install wowjs --save</p>
          </ul>
        </sectiion>
        <section className="work">
          <h1 className="animation__title ">Пример использования React:</h1>
          <p className="final__subtitle">
            1. Создаем отдельный хук useWow в папке hooks, файл называем
            useWow.jsx и вставляем туда этот код:
          </p>

          <pre className={styles.codeBlock}>{`
         // hooks/useWow.js
         import { useEffect } from "react";
         
         const useWow = () => {
           useEffect(() => {
             const initializeWow = async () => {
               try {
                 const wowModule = await import("wow.js");
                 console.log("wowModule:", wowModule);
         
                 // Пробуем разные варианты экспорта
                 const WOW = wowModule.default || wowModule.WOW || wowModule;
                 console.log("WOW constructor:", WOW);
         
                 if (typeof WOW === "function") {
                   new WOW({
                     boxClass: "wow",
                     animateClass: "animated",
                     offset: 50,
                     mobile: true,
                     live: true,
                   }).init();
                   console.log("✅ WOW.js инициализирован");
                 } else {
                   throw new Error("WOW is not a constructor");
                 }
               } catch (error) {
                 console.log("❌ WOW.js error:", error);
                 initFallbackAnimations();
               }
             };
         
             const initFallbackAnimations = () => {
               const observer = new IntersectionObserver(
                 (entries) => {
                   entries.forEach((entry) => {
                     if (entry.isIntersecting) {
                       entry.target.classList.add("animated");
                     }
                   });
                 },
                 { threshold: 0.1 }
               );
         
               document.querySelectorAll(".wow").forEach((el) => {
                 observer.observe(el);
               });
         
               console.log("🔄 Используем резервные анимации");
             };
         
             initializeWow();
           }, []);
         };
         
         export default useWow;
         `}</pre>
          <p className="final__subtitle">2. Использование в компонентах </p>
          <p className="final__subtitle">
            импортируем наш хук в нужный компонент
          </p>
          <pre
            className={styles.codeBlock}
          >{`import useWow from "../../../hooks/useWow";`}</pre>
          <p className="final__subtitle"> и используем его </p>
          <pre className={styles.codeBlock}>{`export default function WOW() {
  useWow();
  return ();`}</pre>
          <p className="final__subtitle">
            Если вы переходили по ссылкам выше, вы могли уже встретить
            Официальный сайт animation.css, но для удобства я покажу как
            пользоваться всеми анимациями и как они выглядит прямо на этой
            странице.
          </p>
          <p className="final__subtitle">
            После установки Animate.css добавьте класс animate__animated к
            элементу вместе с любым из названий анимаций (не забудьте про
            префикс animate__!):
          </p>
          <pre
            className={styles.codeBlock}
          >{`<h1 class="animate__animated animate__bounce">An animated element</h1>`}</pre>
          <p className="final__title">
            Вот и всё! У вас есть анимированный элемент CSS. Супер!
          </p>
        </section>
        <div className="animation">
          <h1 className="test__title__txt">Анимации привлечение внимания</h1>
          <div className="test__content">
            <div className="animation__test">
              <div className="test">
                <p className="test__title">Анимация bounce - Прыжок</p>
                <AnimatedButton animation="animate__bounce">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__bounce"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Важные кнопки, уведомления, призывы к действию
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">Анимация flash - Мерцание</p>
                <AnimatedButton animation="animate__flash">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__flash"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Срочные уведомления, предупреждения
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">Анимация pulse - Пульсация</p>
                <AnimatedButton animation="animate__pulse">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__pulse"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Призывы к действию, интерактивные элементы
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">Анимация heartBeat - Сердцебиение</p>
                <AnimatedButton animation="animate__heartBeat">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__heartBeat"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Лайки, избранное, элементы с эмоциональной нагрузкой
                  </p>
                </div>
              </div>
            </div>
            <h1 className="animation__title">
              Анимации предупреждения и ошибки
            </h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  {" "}
                  Анимация shakeX - Горизонтальная тряска
                </p>
                <AnimatedButton animation="animate__shakeX">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__shakeX"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Ошибки ввода, неверные действия
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">Анимация wobble - Покачивание</p>
                <AnimatedButton animation="animate__wobble">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__wobble"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Привлечение внимания без агрессии
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация shakeY - Вертикальная тряска
                </p>
                <AnimatedButton animation="animate__shakeY">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__shakeY"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Критические ошибки, предупреждения
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация headShake - Покачивание головой
                </p>
                <AnimatedButton animation="animate__headShake">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__headShake"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Мягкие предупреждения, отказ в действии
                  </p>
                </div>
              </div>
            </div>
            <h1 className="animation__title">Плавные движения</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title"> Анимация swing - Качание</p>
                <AnimatedButton animation="animate__swing">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__swing"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Элементы интерфейса, меню, выпадающие списки
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">Анимация wobble - Покачивание</p>
                <AnimatedButton animation="animate__wobble">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__wobble"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Привлечение внимания без агрессии
                  </p>
                </div>
              </div>
            </div>
            <h1 className="animation__title">Игривые и веселые</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">Анимация tada - Фанфары</p>
                <AnimatedButton animation="animate__tada">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__tada"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Достижения, успешные действия, праздничные элементы
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">Анимация flip - Переворот</p>
                <AnimatedButton animation="animate__flip">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__flip"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Игровые элементы, развлекательный контент
                  </p>
                </div>
              </div>

              <div className="test">
                <p className="test__title">Анимация jello - Желе</p>
                <AnimatedButton animation="animate__jello">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__jello"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Игровые элементы, развлекательный контент
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">Анимация rubberBand - Резинка</p>
                <AnimatedButton animation="animate__rubberBand">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__rubberBand"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Интерактивные элементы, hover-эффекты
                  </p>
                </div>
              </div>
            </div>

            <h1 className="animation__title">
              BACK-АНИМАЦИИ - ДРАМАТИЧНОЕ ПОЯВЛЕНИЕ
            </h1>
            <div className="test__content">
              {/* {анимации появления сверху/слева/справа/снизу} */}
              <div className="test">
                <p className="test__title">
                  Анимация backInDown - Появление сверху с отскоком
                </p>
                <AnimatedButton animation="animate__backInDown">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__backInDown"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Важные уведомления, модальные окна, критические сообщения
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация backInLeft - Появление слева с отскоком
                </p>
                <AnimatedButton animation="animate__backInLeft">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__backInLeft"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Боковые меню, всплывающие подсказки, новые элементы в списке
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация backInRight - Появление справа с отскоком
                </p>
                <AnimatedButton animation="animate__backInRight">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__backInRight"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Уведомления, боковые панели, чат-боты
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация backInUp - Появление снизу с отскоком
                </p>
                <AnimatedButton animation="animate__backInUp">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__backInUp"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Плавающие кнопки действий, Toast-уведомления
                  </p>
                </div>
              </div>
            </div>
            {/* закончились */}
            {/* {анимации появления сверху/слева/справа/снизу} и прыгают в конце*/}
            <h1 className="animation__title">ПОЯВЛЕНИЕ С ПРЫЖКОМ</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  Анимация bounceIn - Появление с увеличением
                </p>
                <AnimatedButton animation="animate__bounceIn">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__bounceIn"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Универсальное появление элементов, карточек товаров
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация bounceInDown - Появление сверху{" "}
                </p>
                <AnimatedButton animation="animate__bounceInDown">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__bounceInDown"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Важные уведомления, модальные окна, баннеры
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация bounceInLeft - Появление слева
                </p>
                <AnimatedButton animation="animate__bounceInLeft">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__bounceInLeft"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Использование: Боковые меню, навигация, всплывающие
                    подсказки
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация bounceInRight - Появление справа
                </p>
                <AnimatedButton animation="animate__bounceInRight">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__bounceInRight"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Использование: Уведомления, чат-боты, боковые панели
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация bounceInUp - Появление снизу
                </p>
                <AnimatedButton animation="animate__bounceInUp">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование :</p>
                  <pre>{` className="animate__animated animate__bounceInUp"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Плавающие кнопки, toast-уведомления, мобильные меню
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация jackInTheBox - Появление как из шкатулки
                </p>
                <AnimatedButton animation="animate__jackInTheBox">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование :</p>
                  <pre>{` className="animate__animated animate__jackInTheBox"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Сюрпризы, раскрытие контента, игровые элементы
                  </p>
                </div>
              </div>
            </div>
            {/* закончились */}
            {/* {анимации появления сверху/слева/справа/снизу} очень плавные*/}
            <h1 className="animation__title">ПЛАВНОЕ ПОЯВЛЕНИЕ</h1>

            <div className="test__content content">
              <h1>БАЗОВЫЕ FADE-АНИМАЦИИ</h1>
              <div className="test">
                <p className="test__title">
                  Анимация fadeIn - простое появление
                </p>
                <AnimatedButton animation="animate__fadeIn">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__fadeIn"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Универсальное появление любых элементов
                  </p>
                </div>
              </div>
            </div>
            <h1 className="animation__title">ВЕРТИКАЛЬНЫЕ FADE-АНИМАЦИИ</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  Анимация fadeInDown - Появление сверху
                </p>
                <AnimatedButton animation="animate__fadeInDown">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__fadeInDown"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Уведомления, заголовки, контентные блоки
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация fadeInDownBig - Плавное появление сверху (большая
                  амплитуда)
                </p>
                <AnimatedButton animation="animate__fadeInDownBig">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__fadeInDownBig"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Важные баннеры, модальные окна
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация fadeInUp - Плавное появление снизу
                </p>
                <AnimatedButton animation="animate__fadeInUp">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__fadeInUp"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Кнопки действий, формы, футер-элементы
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация fadeInUpBig - Плавное появление снизу (большая
                  амплитуда)
                </p>
                <AnimatedButton animation="animate__fadeInUpBig">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__fadeInUpBig"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Крупные блоки контента, секции страницы
                  </p>
                </div>
              </div>
            </div>
            <h1 className="animation__title">ГОРИЗОНТАЛЬНЫЕ FADE-АНИМАЦИИ</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  Анимация fadeInLeft - Плавное появление слева
                </p>
                <AnimatedButton animation="animate__fadeInLeft">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__fadeInLeft"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Навигация, боковые меню, шаги процесса
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация fadeInLeftBig - Плавное появление слева (большая
                  амплитуда)
                </p>
                <AnimatedButton animation="animate__fadeInLeftBig">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__fadeInLeftBig"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Боковые панели, крупные навигационные блоки
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация fadeInRight - Плавное появление справа
                </p>
                <AnimatedButton animation="animate__fadeInRight">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__fadeInRight"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Уведомления, вспомогательные панели, чат
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация fadeInRightBig - Плавное появление справа (большая
                  амплитуда)
                </p>
                <AnimatedButton animation="animate__fadeInRightBig">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__fadeInRightBig"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Крупные информационные блоки, галереи
                  </p>
                </div>
              </div>
            </div>
            <h1 className="animation__title">ДИАГОНАЛЬНЫЕ FADE-АНИМАЦИИ</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  Анимация fadeInTopLeft - Плавное появление из верхнего левого
                  угла
                </p>
                <AnimatedButton animation="animate__fadeInTopLeft">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__fadeInTopLeft"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Логотипы, брендовые элементы, декоративные объекты
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация fadeInTopRight - Плавное появление из верхнего
                  правого угла
                </p>
                <AnimatedButton animation="animate__fadeInTopRight">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__fadeInTopRight"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Иконки настроек, кнопки закрытия, вспомогательные элементы
                  </p>
                </div>
              </div>

              <div className="test">
                <p className="test__title">
                  Анимация fadeInBottomLeft - Плавное появление из нижнего
                  левого угла
                </p>
                <AnimatedButton
                  animation="animate__fadeInBottomLeft
"
                >
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__fadeInBottomLeft
"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Навигация, ссылки, дополнительные материалы
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация fadeInBottomRight - Плавное появление из нижнего
                  правого угла
                </p>
                <AnimatedButton animation="animate__fadeInBottomRight">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__fadeInBottomRight"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Чат-боты, помощь, служба поддержки
                  </p>
                </div>
              </div>
            </div>
            {/* закончились */}
            {/* перевертыши*/}
            <h1 className="animation__title">FLIP-АНИМАЦИИ - 3D ПЕРЕВОРОТЫ</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  Анимация flipInX - Переворот по горизонтальной оси (как
                  монетка)
                </p>
                <AnimatedButton animation="animate__flipInX">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__flipInX"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Переключение состояний, раскрытие карточек, смена контента
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация flipInY - Переворот по вертикальной оси (как дверь)
                </p>
                <AnimatedButton animation="animate__flipInY">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__flipInY"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Открытие боковых панелей, навигация, интерактивные элементы
                  </p>
                </div>
              </div>
            </div>
            {/* закончились */}
            <h1 className="animation__title">
              LIGHTSPEED-АНИМАЦИИ - СКОРОСТНОЕ ПОЯВЛЕНИЕ
            </h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  Анимация lightSpeedInRight - Молниеносное появление справа с
                  наклоном
                </p>
                <AnimatedButton
                  animation="animate__lightSpeedInRight
"
                >
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__lightSpeedInRight
"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Срочные уведомления, экстренные сообщения, быстрые
                    оповещения
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация lightSpeedInLeft - Молниеносное появление слева с
                  наклоном
                </p>
                <AnimatedButton animation="animate__lightSpeedInLeft">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__lightSpeedInLeft"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Новые сообщения чата, обновления в реальном времени,
                    спортивные результаты
                  </p>
                </div>
              </div>
            </div>
            {/* закончились */}
            <h1 className="animation__title">
              АНИМАЦИИ - ПОЯВЛЕНИЕ С ВРАЩЕНИЕМ
            </h1>
            <div className="test__content content">
              <h1>БАЗОВЫЕ ROTATE-АНИМАЦИИ</h1>
              <div className="test">
                <p className="test__title">Анимация rotateIn</p>
                <AnimatedButton animation="animate__rotateIn">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__rotateIn"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Логотипы, медиа-контент, декоративные элементы
                  </p>
                </div>
              </div>
            </div>
            <h1 className="animation__title">НИЖНИЕ УГЛЫ ROTATE-АНИМАЦИИ</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  Анимация rotateInDownLeft - Появление с вращением из нижнего
                  левого угла
                </p>
                <AnimatedButton
                  animation="animate__rotateInDownLeft
"
                >
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__rotateInDownLeft
"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Вспомогательные кнопки, навигация, дополнительные
                    инструменты
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация rotateInDownRight - Появление с вращением из нижнего
                  правого угла
                </p>
                <AnimatedButton animation="animate__rotateInDownRight">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__rotateInDownRight"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Чат-виджеты, помощь, служба поддержки
                  </p>
                </div>
              </div>
            </div>
            <h1 className="animation__title">ВЕРХНИЕ УГЛЫ ROTATE-АНИМАЦИИ</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  Анимация rotateInUpLeft - Появление с вращением из верхнего
                  левого угла
                </p>
                <AnimatedButton animation="animate__rotateInUpLeft">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__rotateInUpLeft"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Меню настроек, фильтры, параметры
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация rotateInUpRight - Появление с вращением из верхнего
                  правого угла
                </p>
                <AnimatedButton animation="animate__rotateInUpRight">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__rotateInUpRight"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Использование: Уведомления, оповещения, иконки статуса
                  </p>
                </div>
              </div>
            </div>
            {/* закончились */}
            <h1 className="animation__title">АНИМАЦИИ - ОСОБЫЕ ЭФФЕКТЫ</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  Анимация jackInTheBox - Появление как из шкатулки с
                  растяжением
                </p>
                <AnimatedButton animation="animate__jackInTheBox">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__jackInTheBox"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Сюрпризы, раскрытие секретов, игровые элементы, Easter eggs
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация rollIn - Вкатывание с вращением как колесо
                </p>
                <AnimatedButton animation="animate__rollIn">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__rollIn"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Игровые персонажи, аватары, развлекательный контент, анонсы
                  </p>
                </div>
              </div>
            </div>
            {/* закончились */}
            <h1 className="animation__title">
              ZOOM-АНИМАЦИИ - ПОЯВЛЕНИЕ МАСШТАБИРОВАНИЕМ
            </h1>
            <div className="test__content content">
              <h1>БАЗОВЫЕ ZOOM-АНИМАЦИИ</h1>
              <div className="test">
                <p className="test__title">
                  Анимация zoomIn - Появление увеличением из центра
                </p>
                <AnimatedButton animation="animate__zoomIn">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде :</p>
                  <pre>{` className="animate__animated animate__zoomIn"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Модальные окна, изображения, детализация контента
                  </p>
                </div>
              </div>
            </div>
            <h1 className="animation__title">НАПРАВЛЕННЫЕ ZOOM-АНИМАЦИИ</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  Анимация zoomInDown - Появление увеличением сверху вниз
                </p>
                <AnimatedButton animation="animate__zoomInDown">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__zoomInDown"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Выпадающие меню, раскрывающиеся списки, уведомления
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация zoomInLeft - Появление увеличением слева направо
                </p>
                <AnimatedButton animation="animate__zoomInLeft">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__zoomInLeft"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Боковые панели, навигация, шаги процесса
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация zoomInRight - Появление увеличением справа налево
                </p>
                <AnimatedButton animation="animate__zoomInRight">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__zoomInRight"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Использование: Чат-окна, уведомления, информационные панели
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация zoomInUp - Появление увеличением снизу вверх
                </p>
                <AnimatedButton animation="animate__zoomInUp">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__zoomInUp"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Использование: Всплывающие подсказки, тултипы, поднимающиеся
                    элементы
                  </p>
                </div>
              </div>
            </div>
            {/* закончились */}
            <h1 className="animation__title">ПЛАВНОЕ ВЫЕЗЖАНИЕ</h1>
            <div className="test__content">
              <div className="test">
                <p className="test__title">
                  Анимация slideInDown - Выезжание сверху вниз
                </p>
                <AnimatedButton animation="animate__slideInDown">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__slideInDown"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Шапки сайта, верхние меню, баннеры, уведомления
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация slideInLeft - Выезжание слева направо
                </p>
                <AnimatedButton animation="animate__slideInLeft">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__slideInLeft"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Использование: Боковые меню, навигационные панели, шаги
                    процесса
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация slideInRight - Выезжание справа налево
                </p>
                <AnimatedButton animation="animate__slideInRight">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__slideInRight"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Использование: Чат-виджеты, корзины, уведомления, боковые
                    панели
                  </p>
                </div>
              </div>
              <div className="test">
                <p className="test__title">
                  Анимация slideInUp - Выезжание снизу вверх
                </p>
                <AnimatedButton animation="animate__slideInUp">
                  Кликни на меня :)
                </AnimatedButton>
                <div className="test__bot">
                  <p className="test__title">Использование в коде:</p>
                  <pre>{` className="animate__animated animate__slideInUp"`}</pre>
                  <p className="test__title">Использование на сайте: </p>
                  <p className="test__subtitle">
                    Использование: Футеры, всплывающие панели, формы, кнопки
                    действий
                  </p>
                </div>
              </div>
            </div>
            {/* закончились */}
          </div>
        </div>
        <p className="final__title">
          Теперь вы можете добавлять анимации к любым элементам.
        </p>

        <section className={styles.final}>
          <p className="final__subtitle">
            WOW.js — отличный инструмент для быстрого и простого добавления
            анимаций при скролле на ваш сайт. Если вам нужно "оживить" лендинг
            или блог без лишних сложностей, он будет идеальным выбором. Однако
            для сложных, кастомных и высокопроизводительных анимаций лучше
            рассматривать более современные и мощные альтернативы.
          </p>
        </section>
      </div>
    </div>
  );
}
