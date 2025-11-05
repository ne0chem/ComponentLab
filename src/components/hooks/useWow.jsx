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
