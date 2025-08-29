
/* slider de encabezado */

const btnLeft = document.querySelector(".btn-left"),
      btnRight = document.querySelector(".btn-right"),
      slider =document.querySelector("#slider"),
      sliderSection = document.querySelectorAll(".slider-section");

btnLeft.addEventListener("click", e => moveToLeft())
btnRight.addEventListener("click", e => moveToRight())

setInterval(() => {
    moveToRight()

},4000);




let operacion = 0,
    counter = 0,
    widthImg = 100 / sliderSection.length;


function moveToRight() {
    if (counter >= sliderSection.length-1) {
        counter = 0;
        operacion = 0;
        slider.style.transform = `translate(-${operacion}%)`;
        slider.style.transition = "none"
    } else {
        counter++;

        
    operacion = operacion + widthImg
    slider.style.transform = `translate(-${operacion}%)`;
    slider.style.transition = "all ease .90s"


    }


}

function moveToLeft() {
     counter--;
     if (counter  < 0 ) {
        counter = sliderSection.length-1;
        operacion = widthImg * (sliderSection.length-1)
        console.log(operacion)
        slider.style.transform = `translate(-${operacion}%)`;
          slider.style.transition = "none"
     } else {
        operacion = operacion - widthImg;
         slider.style.transform = `translate(-${operacion}%)`;
         slider.style.transition = "all ease .90s"
     }


}


/* efecto scroll */



var header = document.getElementById('Header');

header.style.backgroundColor = '#f5eef8';
 window.addEventListener('scroll', () => {

    var scroll = window.scrollY;

    if (scroll>10) {
      header.style.backgroundColor = '#f5eef8'

    } else {
        header.style.backgroundColor = '#f5eef8'
    }




 } 


)










/*

const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

document.getElementById('prevBtn').addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateCarousel();
});

document.getElementById('nextBtn').addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % slides.length;
  updateCarousel();
});

function updateCarousel() {
  const offset = -currentSlide * (200 + 10); // Ancho de la imagen más el espacio entre ellas
  document.querySelector('.slides').style.transform = `translateX(${offset}px)`;
}

window.addEventListener('resize', updateCarousel);

updateCarousel();  */








   /* carrusel de descuentos */




document.addEventListener("DOMContentLoaded", function() {
  const carousel = document.querySelector(".carousel");
  const slides = document.querySelectorAll(".slide");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  let currentIndex = 0;
  const totalSlides = slides.length;

  function updateCarousel() {
    carousel.style.transform = `translateX(-${currentIndex * 13}%)`;
  }

  function nextSlide() {
    currentIndex++;
    if (currentIndex >= totalSlides) {
      currentIndex = 0;
    }
    updateCarousel();
  }

  function prevSlide() {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = totalSlides - 1;
    }
    updateCarousel();
  }

  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);

  // Auto-play functionality (optional)
   setInterval(nextSlide, 2000); // Change slide every 5 seconds
});










  /*



document.getElementById('contactForm').addEventListener('submit', function(event) {
  // Prevenir el envío del formulario para mostrar el mensaje
  event.preventDefault();

  // Mostrar el mensaje de confirmación
  document.getElementById('confirmationMessage').style.display = 'block';

  // Enviar el formulario después de mostrar el mensaje
  this.submit(); 



}); 
       */
