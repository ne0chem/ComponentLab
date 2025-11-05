import React from "react";
import styles from "./YOP.module.css";

export default function YOP() {
  return (
    <div>
      <div className="container">
        <div className={styles.container}>
          <div className={styles.container__osn}>
            <div className={styles.info}>
              <div className={styles.section__odin}>
                <h3 className={styles.title}>Yup - </h3>
                <p className={styles.subTitle}>
                  это мощная библиотека для проверки схем, которая помогает
                  легко применять правила к формам и полям React. В сочетании с
                  React hook form она позволяет создавать высокоэффективные
                  формы с минимальным количеством шаблонного кода и мгновенно
                  предоставлять пользователям обратную связь, если поле формы
                  заполнено неправильно.
                </p>
              </div>
              <span className={styles.text__dop}>
                Ручная валидация форм в React отнимает много времени и часто
                приводит к непоследовательному поведению. Yup решает эту
                проблему, предоставляя декларативный способ описания схем
                данных. Он централизует всю логику проверок, автоматически
                обрабатывает ошибки и приводит ввод пользователя к нужному типу,
                что делает работу с формами значительно надежнее и проще.
              </span>
              <div className="section__dva">
                <div className="info__container">
                  <h2 className={styles.text}>
                    Зачем использовать Yup для валидации?
                  </h2>
                </div>
                <ul className="info__spisok">
                  <li className={styles.text__dop}>
                    Используя Yup, вы можете упростить проверку форм, сохранив
                    при этом чистоту и масштабируемость своей кодовой базы.
                  </li>
                  <li className={styles.text__dop}>
                    Он имеет декларативную схему проверки, позволяющую задавать
                    сложные правила проверки в понятном и удобном для чтения
                    формате.
                  </li>
                  <li className={styles.text__dop}>
                    Это позволяет централизовать логику проверки для нескольких
                    форм, что делает ее многоразовой и удобной в обслуживании.
                  </li>
                  <li className={styles.text__dop}>
                    Он лёгкий и производительный, с минимальными накладными
                    расходами, что делает его идеальным для использования на
                    стороне клиента.
                  </li>
                </ul>
              </div>
              <div className="section__dowloand">
                <h3 className={styles.text}>Установка:</h3>
                <p className={styles.codeBlock}>
                  npm install react-hook-form @hookform/resolvers yup
                </p>
              </div>
              <div className="section__chetri"></div>
              <div className={styles.text}>
                <h3>Использование: </h3>
              </div>
              <p className={styles.text__dop}>
                Логично добавить отдельный файл и папку для обработки форм и др.
                Папку назовем utiles, файл validation.
              </p>
              <div className={styles.text__dop}>
                <p>Пример структуры проекта (React)</p>
                <div className="structure">
                  <pre className={styles.codeBlock}>
                    {`src/
├── components/
│   ├── forms/
│   │   ├── LoginForm/
│   │   │   ├── LoginForm.jsx
│   │   │   └── LoginForm.module.css
│   │   └── RegistrationForm/
│   │       ├── RegistrationForm.jsx
│   │       └── RegistrationForm.module.css
│   └── pages/
│       ├── Login/
│       │   ├── Login.jsx
│       │   └── Login.module.css
│       └── Registration/
│           ├── Registration.jsx
│           └── Registration.module.css
└── utils/
    └── validation.js`}
                  </pre>
                </div>
                <div className="section__pyat">
                  <h3 className={styles.text}>Содержимое validation.js:</h3>
                  <p className={styles.text__dop}>
                    В начале файла обязательно добавляем правила для проверки
                  </p>
                  <p className={styles.text__dop}>
                    Название объекта можно выбрать любоe, я использую
                    “loginShema” и “registerShema”
                  </p>
                  <div className="import">
                    <pre className={styles.codeBlock}>
                      {`import {boolean, object, string, ref} from "yup";`}
                    </pre>
                  </div>
                  <p className="import__title">
                    Это коробка с готовыми штампами для проверки данных. Вы
                    берете нужные штампы и ставите их на поля формы.
                  </p>
                  <h1 className={styles.text}>
                    В начале файла обязательно добавляем праввила для проверки
                  </h1>
                  <div className="import__login">
                    <p className="login__text"></p>
                    <div className="login__code">
                      <pre className={styles.codeBlock}>
                        {`export const loginSchema = object({
  login: string().required("Логин обязательное поле"),
  password: string().required("Пароль обязательное поле"),
  checkbox: boolean().isTrue("Согласие с условиями обязательное поле"),
});`}
                      </pre>
                    </div>
                  </div>
                  <div className="import__register">
                    <p className="register_text"></p>
                    <div className="register__code">
                      <pre className={styles.codeBlock}>
                        {`export const registerSchema = object({
  name: string()
    .required("Имя обязательное поле")
    .min(2, "Имя должно содержать минимум 2 символа"),

  login: string()
    .min(3, "Логин должен содержать минимум 3 символа")
    .max(10, "Логин должен содержать максимум 10 символов")
    .required("Логин обязательное поле"),

  email: string()
    .email("Введите корректный email")
    .required("Email обязательное поле"),

  password: string()
    .min(6, "Пароль должен содержать минимум 6 символов")
    .required("Пароль обязательное поле"),

  repeatPassword: string()
    .required("Подтверждение пароля обязательно")
    .oneOf([ref("password")], "Пароли не совпадают"),

  terms: boolean().isTrue("Вы должны согласиться с условиями использования"),
});`}
                      </pre>
                    </div>
                    <h4 className="register__code__text__title">
                      В этом примере представлено использование yup для инпутов
                      при регистрации пользователя и авторизации. Это
                      максимально дефолтные настройки, но можно добавить еще
                      проверки на свой вкус, об этом ниже и более подробно
                      ниже(клик и переход на все проверки yup)
                    </h4>
                  </div>
                  <div className="section__chest">
                    <h3 className={styles.text}>Использование:</h3>
                    <p>Добавляем библитеку в наш файл с инпутами</p>
                    <div className="use__code">
                      <pre className={styles.codeBlock}>
                        {`import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

Не забываем подключить наш файл с логикой 
import { registerSchema } from "../../utils/validation";`}
                      </pre>
                    </div>
                    <div className="section__sem">
                      <h3 className={styles.text}>
                        Сам наш файл ( именно где импуты) будет выглядить так :
                      </h3>
                      <div className="pre__code">
                        <pre className={styles.codeBlock}>
                          {`                      const Register = () => {
  const { register, handleSubmit, formState } = useForm({
    resolver: yupResolver(registerSchema), // Подключение Yup-схемы валидации
  });

  const onSubmit = (formValues) => {
    alert("Вы успешно зарегистрированы");
    console.log(formValues);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Поле имени с валидацией */}
      <div>
        <input
          {...register("name")}
          placeholder="Введите ваше имя"
          type="text"
        />
        <p>{formState.errors.name?.message}</p> {/* Отображение ошибок Yup */}
      </div>

      {/* Поле email с валидацией */}
      <div>
        <input
          {...register("email")}
          placeholder="Введите email адрес"
          type="email"
        />
        <p>{formState.errors.email?.message}</p>
      </div>

      {/* Поле логина с валидацией */}
      <div>
        <input
          {...register("login")}
          placeholder="Придумайте логин"
          type="text"
        />
        <p>{formState.errors.login?.message}</p>
      </div>

      {/* Поле пароля с валидацией */}
      <div>
        <input
          {...register("password")}
          placeholder="Придумайте пароль"
          type="password"
        />
        <p>{formState.errors.password?.message}</p>
      </div>

      {/* Подтверждение пароля с Yup-валидацией совпадения */}
      <div>
        <input
          {...register("repeatPassword")}
          placeholder="Повторите пароль"
          type="password"
        />
        <p>{formState.errors.repeatPassword?.message}</p>
      </div>

      {/* Чекбокс с обязательной валидацией через Yup */}
      <div>
        <label>
          <input {...register("terms")} type="checkbox" />
          Я согласен с условиями
        </label>
        <p>{formState.errors.terms?.message}</p>
      </div>

      {/* Кнопка отправки формы */}
      <button type="submit">Зарегистрироваться</button>
    </form>
  );
};

export default Register;`}
                        </pre>
                      </div>
                    </div>
                    <div className="section__last">
                      <h3 className={styles.text}>ТИПЫ данных и валидаторы </h3>
                      <div className="string">
                        <h4 className={styles.string__title}>
                          Строки (String)
                        </h4>
                        <div className="string__code">
                          <pre
                            className={styles.codeBlock}
                          >{`const stringSchema = yup.string()
  .required('Обязательное поле')
  .min(2, 'Минимум 2 символа')
  .max(50, 'Максимум 50 символов')
  .matches(/^[a-zA-Z]+$/, 'Только латинские буквы')
  .email('Некорректный email')
  .url('Некорректный URL')
  .trim() // автоматическое обрезание пробелов
  .lowercase(); // приведение к нижнему регистру`}</pre>
                        </div>
                      </div>
                      <div className="string">
                        <h4 className={styles.string__title}>Числа (Number)</h4>
                        <div className="string__code">
                          <pre
                            className={styles.codeBlock}
                          >{`const numberSchema = yup.number()
  .required('Обязательное поле')
  .min(0, 'Не может быть отрицательным')
  .max(100, 'Не может быть больше 100')
  .integer('Должно быть целым числом')
  .positive('Должно быть положительным')
  .typeError('Должно быть числом'); // для обработки некорректного ввода`}</pre>
                        </div>
                      </div>
                      <div className="string">
                        <h4 className={styles.string__title}>
                          Булевы значения (Boolean)
                        </h4>
                        <div className="string__code">
                          <pre
                            className={styles.codeBlock}
                          >{`Булевы значения (Boolean)

const booleanSchema = yup.boolean()
  .required('Необходимо согласие')
  .oneOf([true], 'Необходимо согласие');`}</pre>
                        </div>
                      </div>
                      <div className="string">
                        <h4 className={styles.string__title}>
                          Массивы (Array)
                        </h4>
                        <div className="string__code">
                          <pre
                            className={styles.codeBlock}
                          >{`const arraySchema = yup.array()
  .of(yup.string().required())
  .min(1, 'Выберите хотя бы один элемент')
  .max(3, 'Не более 3 элементов');`}</pre>
                        </div>
                      </div>
                      <div className="string">
                        <h4 className={styles.string__title}>Даты (Date)</h4>
                        <div className="string__code">
                          <pre
                            className={styles.codeBlock}
                          >{`const dateSchema = yup.date()
  .required('Дата обязательна')
  .min(new Date(), 'Дата не может быть в прошлом')
  .max(new Date(2025, 0, 1), 'Дата не может быть после 2025 года');`}</pre>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
