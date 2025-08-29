


var header = document.getElementById('Header');

header.style.backgroundColor = '#f5eef8 ';
window.addEventListener('scroll', () => {

   var scroll = window.scrollY

   if (scroll>10) {
     header.style.backgroundColor = '#f5eef8 '

   } else {
       header.style.backgroundColor = '#f5eef8'
   }




} 


)



document.addEventListener('DOMContentLoaded', () => {
const catalogoDiv = document.getElementById('catalogo');
const detallesDiv = document.getElementById('detallesProducto');
const filtroCategorias = document.getElementById('filtroCategorias');

fetch('productosmujer.json')
.then(response => response.json())
.then(data => {
  // Agregar las categorías al filtro
  data.categorias.forEach(categoria => {
    const option = document.createElement('option');
    option.value = categoria.nombre.toLowerCase();
    option.textContent = categoria.nombre;
    filtroCategorias.appendChild(option);
  });

  // Mostrar todos los productos al inicio
  mostrarProductos(data.categorias);

  // Agregar evento para filtrar productos
  filtroCategorias.addEventListener('change', (event) => {
    const categoriaSeleccionada = event.target.value;
    if (categoriaSeleccionada === 'todos') {
      mostrarProductos(data.categorias);
    } else {
      const categoriasFiltradas = data.categorias.filter(categoria => categoria.nombre.toLowerCase() === categoriaSeleccionada);
      mostrarProductos(categoriasFiltradas);
    }
  });
})
.catch(error => console.error('Error al cargar el catálogo:', error));

function mostrarProductos(categorias) {
catalogoDiv.innerHTML = ''; // Limpiar el catálogo antes de mostrar
categorias.forEach(categoria => {
  const categoriaDiv = document.createElement('div');
  categoriaDiv.className = 'categoria';
  categoriaDiv.innerHTML = `<h2>${categoria.nombre}</h2>`;
  categoria.productos.forEach(producto => {
    const productoDiv = document.createElement('div');
    productoDiv.className = 'producto';
    productoDiv.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}" class="imagen-producto" data-id="${producto.id}">
      <h3>${producto.nombre}</h3>
      <p>Precio: ${formatearPrecio(producto.precio)}</p> <!-- Aquí se muestra el precio en el formato deseado -->
     
    `;
    // Agregar evento de clic a la imagen
    productoDiv.addEventListener('click', () => {
      mostrarDetalles(producto);
    });
    categoriaDiv.appendChild(productoDiv);
  });
  catalogoDiv.appendChild(categoriaDiv);
});
}

function formatearPrecio(precio) {
return precio.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' $';
}



// La función mostrarDetalles permanece sin cambios


function mostrarDetalles(producto) {
// Ocultar el catálogo
catalogoDiv.style.display = 'none';

// Mostrar los detalles del producto
detallesDiv.innerHTML = `
  <h2>${producto.nombre}</h2>
  <img src="${producto.imagen}" alt="${producto.nombre}" id="imgPrincipal" style="width: 300px;">
  <p id="descripcion">${producto.descripcion}</p>
    <p id="precio">Precio: ${formatearPrecio(producto.precio)}</p> <!-- Aquí se muestra el precio en el formato deseado -->
 
  <p id="talles">Talles: ${producto.talles.join(', ')}</p>
  <div id="imagenesAdicionales">
    ${producto.imagenes.map(imgUrl => `<img src="${imgUrl}" alt="${producto.nombre}">`).join('')}
  </div>
  <button id="btnVolver">Volver al Catálogo</button>
   <a href="contacto.html" id="btnContactanos">Contáctanos</a> 
`;

detallesDiv.style.display = 'block'; // Mostrar el contenedor de detalles

// Desplazar la vista a la parte superior de la página
window.scrollTo(0, 0);

// Agregar evento para volver al catálogo
document.getElementById('btnVolver').addEventListener('click', () => {
  detallesDiv.style.display = 'none'; // Ocultar detalles
  catalogoDiv.style.display = 'block'; // Mostrar catálogo

  window.scrollTo(0, 0);
});
}
});




