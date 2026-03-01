// TESTIMONIOS CON ESTRELLAS
const testimonials = [
  {nombre:"María Pérez",comentario:"Excelente atención, mi perro está feliz",img:"https://randomuser.me/api/portraits/women/1.jpg", estrellas:5},
  {nombre:"Juan Rodríguez",comentario:"Muy profesionales y atentos",img:"https://randomuser.me/api/portraits/men/2.jpg", estrellas:4},
  {nombre:"Laura Díaz",comentario:"Mi gato feliz y tranquilo",img:"https://randomuser.me/api/portraits/women/3.jpg", estrellas:5},
  {nombre:"Pedro Gómez",comentario:"Recomendados, excelente servicio",img:"https://randomuser.me/api/portraits/men/4.jpg", estrellas:5},
  {nombre:"Ana Martínez",comentario:"Gran servicio y atención",img:"https://randomuser.me/api/portraits/women/5.jpg", estrellas:4},
  {nombre:"Luis Torres",comentario:"Instalaciones modernas y cómodas",img:"https://randomuser.me/api/portraits/men/6.jpg", estrellas:5},
  {nombre:"Carmen López",comentario:"Muy amables y atentos con mi mascota",img:"https://randomuser.me/api/portraits/women/7.jpg", estrellas:5},
  {nombre:"José Ramírez",comentario:"Mi perro encantado con la atención",img:"https://randomuser.me/api/portraits/men/8.jpg", estrellas:4},
  {nombre:"Sofía Herrera",comentario:"Atención rápida y eficaz",img:"https://randomuser.me/api/portraits/women/9.jpg", estrellas:5},
  {nombre:"Miguel Castro",comentario:"Los mejores veterinarios de la ciudad",img:"https://randomuser.me/api/portraits/men/10.jpg", estrellas:5}
];

let index = 0;
const container = document.getElementById("testimonialContainer");

function renderStars(count){
  let stars = '';
  for(let i=0; i<5; i++){
    if(i < count) stars += '<i class="fas fa-star text-warning"></i> ';
    else stars += '<i class="far fa-star text-warning"></i> ';
  }
  return stars;
}

function renderTestimonials(){
  container.innerHTML = "";
  for(let i=0; i<4; i++){
    let item = testimonials[(index+i)%testimonials.length];
    container.innerHTML += `
      <div class="col-md-3">
        <div class="card testimonial-card p-3 text-center">
          <img src="${item.img}" class="rounded-circle mb-3 heartbeat" width="80" height="80">
          <h6>${item.nombre}</h6>
          <div class="mb-2">${renderStars(item.estrellas)}</div>
          <p>${item.comentario}</p>
        </div>
      </div>`;
  }
}

// Botones siguiente y anterior
document.getElementById("nextBtn").onclick = () => {
  index = (index+1)%testimonials.length;
  renderTestimonials();
};
document.getElementById("prevBtn").onclick = () => {
  index = (index-1+testimonials.length)%testimonials.length;
  renderTestimonials();
};

// Rotación automática
setInterval(() => {
  index = (index+1)%testimonials.length;
  renderTestimonials();
},5000);

// Inicializar
renderTestimonials();

// FORMULARIO CON VALIDACIÓN Y MODAL DE CONFIRMACIÓN
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  let nombre = document.getElementById("nombre").value.trim();
  let email = document.getElementById("email").value.trim();
  let mensaje = document.getElementById("mensaje").value.trim();
  let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(!regex.test(email)){
    alert("Correo inválido. Por favor ingresa un email válido.");
    return;
  }

  let mailtoLink = `mailto:clinicavet@gmail.com?subject=Consulta de ${nombre}&body=${mensaje}`;
  window.location.href = mailtoLink;

  // Mostrar modal de confirmación
  setTimeout(() => {
    let modal = new bootstrap.Modal(document.getElementById('confirmModal'));
    modal.show();
  }, 800);

  this.reset();
});