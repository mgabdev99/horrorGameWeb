document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".section");

  sections.forEach((section, sectionIndex) => {
    const image = section.querySelector(".image");
    const text = section.querySelector(".text");

    [image, text].forEach(el => {
      if (el) {
        el.style.opacity = 0;
        el.style.transform = "translateY(50px)";
        el.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
      }
    });

    setTimeout(() => {
      if (image) {
        image.style.opacity = 1;
        image.style.transform = "translateY(0)";
      }
      if (text) {
        text.style.opacity = 1;
        text.style.transform = "translateY(0)";
      }
    }, sectionIndex * 300);
  });
});
