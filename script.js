// Met à jour la zone d'aperçu avec la photo sélectionnée.
function upDate(photo) {
  const image = photo.querySelector("img");
  const caption = photo.querySelector("figcaption");
  const display = document.getElementById("image-display");

  display.style.backgroundImage = `linear-gradient(rgba(20, 35, 30, 0.62), rgba(20, 35, 30, 0.62)), url("${image.src}")`;
  display.style.backgroundSize = "cover";
  display.style.backgroundPosition = "center";
  display.style.color = "#ffffff";

  document.getElementById("display-text").textContent =
    `${caption.textContent} — ${image.alt}`;
}

// Restaure le texte initial lorsque la photo n'est plus survolée ou sélectionnée.
function undo() {
  const display = document.getElementById("image-display");
  display.style.backgroundImage = "none";
  display.style.backgroundColor = "#ffffff";
  display.style.color = "#1d2b2a";
  document.getElementById("display-text").textContent =
    "Choisissez une photographie pour afficher sa description.";
}

// Ajoute tabindex à chaque figure afin de permettre la navigation au clavier.
function addTabIndex() {
  console.log("Événement load déclenché : ajout de tabindex aux figures.");

  const figures = document.querySelectorAll(".photo-card");

  for (let i = 0; i < figures.length; i++) {
    figures[i].setAttribute("tabindex", "0");

    figures[i].addEventListener("mouseover", function () {
      upDate(this);
    });

    figures[i].addEventListener("mouseleave", undo);

    figures[i].addEventListener("focus", function () {
      upDate(this);
    });

    figures[i].addEventListener("blur", undo);
  }
}

// Lance la fonction lorsque la page a terminé de se charger.
window.addEventListener("load", addTabIndex);