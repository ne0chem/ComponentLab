import React from "react";
import { useEffect } from "react";
import useWow from "../components/hooks/useWow";

export default function Motivation() {
  useEffect(() => {
    // Резервная активация анимаций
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

    const elements = document.querySelectorAll(".fade-in-left, .fade-in-right");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div style={{ padding: "50px", minHeight: "200vh" }}>
      {" "}
      {/* Увеличили высоту для скролла */}
      {/* Больше пространства для скролла */}
      <div
        style={{
          height: "800px",
          background: "#f0f0f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h2>Прокрутите вниз чтобы увидеть анимации...</h2>
      </div>
      {/* Тестовые элементы с большими отступами */}
      <div
        className="wow fade-in-right"
        style={{
          padding: "40px",
          background: "red",
          color: "white",
          margin: "100px 0",
          borderRadius: "10px",
        }}
      >
        <h3>Тест 1: fadeIn (должен работать всегда)</h3>
        <p>Этот элемент должен плавно появиться при скролле</p>
      </div>
      <div style={{ height: "300px", background: "#e0e0e0" }}></div>
      <div
        className="wow fadeInUp"
        data-wow-delay="0.3s"
        style={{
          padding: "40px",
          background: "blue",
          color: "white",
          margin: "100px 0",
          borderRadius: "10px",
        }}
      >
        <h3>Тест 2: fadeInUp с задержкой</h3>
        <p>Этот элемент должен выезжать снизу с задержкой</p>
      </div>
      <div style={{ height: "300px", background: "#d0d0d0" }}></div>
      <div
        className="wow bounceIn"
        data-wow-delay="0.5s"
        style={{
          padding: "40px",
          background: "green",
          color: "white",
          margin: "100px 0",
          borderRadius: "10px",
        }}
      >
        <h3>Тест 3: bounceIn</h3>
        <p>Этот элемент должен появиться с bounce эффектом</p>
      </div>
      <div style={{ height: "300px", background: "#c0c0c0" }}></div>
      {/* Дополнительные тесты разных анимаций */}
      <div
        className="wow slideInLeft"
        style={{
          padding: "40px",
          background: "purple",
          color: "white",
          margin: "100px 0",
          borderRadius: "10px",
        }}
      >
        <h3>Тест 4: slideInLeft</h3>
        <p>Выезд слева</p>
      </div>
      <div style={{ height: "300px", background: "#b0b0b0" }}></div>
      <div
        className="wow zoomIn"
        data-wow-delay="0.4s"
        style={{
          padding: "40px",
          background: "orange",
          color: "white",
          margin: "100px 0",
          borderRadius: "10px",
        }}
      >
        <h3>Тест 5: zoomIn</h3>
        <p>Увеличение из центра</p>
      </div>
      <div style={{ height: "300px", background: "#a0a0a0" }}></div>
      <div
        className="wow rotateIn"
        data-wow-delay="0.6s"
        style={{
          padding: "40px",
          background: "teal",
          color: "white",
          margin: "100px 0",
          borderRadius: "10px",
          transformStyle: "preserve-3d", // важно для rotate
        }}
      >
        <h3>Тест 6: rotateIn</h3>
        <p>Появление с вращением</p>
      </div>
    </div>
  );
}
