// Mostrar / ocultar secciones
function toggleSection(id) {
  const section = document.getElementById(id);
  section.classList.toggle("hidden");
}

// Resaltar habilidades al pasar el mouse
const skills = document.querySelectorAll(".skill");
skills.forEach(skill => {
  skill.addEventListener("mouseover", () => skill.classList.add("resaltado"));
  skill.addEventListener("mouseout", () => skill.classList.remove("resaltado"));
});
