const directors = document.getElementsByClassName("director-item");

for (let i = 0; i < directors.length; i++) {
    const button = directors[i].querySelector(".director-button");
    button.addEventListener("click", () => {
        directors[i].classList.toggle("active");
        button.setAttribute("aria-expanded", directors[i].classList.contains("active"));
    });
}