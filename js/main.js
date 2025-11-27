const track = document.querySelector(".track");
const slide = document.querySelectorAll(".slide");
const btnPrev = document.querySelector(".btn-prev");
const btnNext = document.querySelector(".btn-next");
const active = document.querySelector(".active");

let currentSlide = 0;
// slide
const transformSlide = () => {
  if (currentSlide === slide.length - 1) {
    currentSlide = 0;
    let width = slide[0].offsetWidth;
    track.style.transform = `translateX(0px)`;
  } else {
    currentSlide++;
    let width = slide[0].offsetWidth;
    track.style.transform = `translateX(${width * -1 * currentSlide}px)`;
  }
};
// Next
btnNext.addEventListener("click", () => {
  transformSlide();
});

// Prev
btnPrev.addEventListener("click", () => {
  if (currentSlide === 0) {
    currentSlide = slide.length - 1;
    let width = slide[0].offsetWidth;
    track.style.transform = `translateX(${width * -1 * currentSlide}px)`;
  } else {
    currentSlide--;
    let width = slide[0].offsetWidth;
    track.style.transform = `translateX(${width * -1 * currentSlide}px)`;
  }
});
//Slide chạy
setInterval(transformSlide, 4000);
