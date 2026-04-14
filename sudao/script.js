let index = 0;
const images = document.querySelectorAll(".carousel img");

function showSlide() {
  images.forEach(img => img.classList.remove("active"));
  images[index].classList.add("active");

  index++;

  if (index >= images.length) {
    window.location.href = "explicacao.html"; // vai pra explicação
  }
}

setInterval(showSlide, 2000);