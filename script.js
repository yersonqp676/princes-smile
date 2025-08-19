let carrito = [];

function agregarCarrito(producto, precio) {
  carrito.push({ producto, precio });
  mostrarCarrito();
}

function mostrarCarrito() {
  let lista = document.getElementById('lista-carrito');
  let total = document.getElementById('total');
  lista.innerHTML = '';
  let suma = 0;
  carrito.forEach(item => {
    lista.innerHTML += `<li>${item.producto} - S/ ${item.precio}</li>`;
    suma += item.precio;
  });
  total.innerText = `Total: S/ ${suma}`;
}

function enviarWhatsApp() {
  let texto = 'Pedido Princess Smile:%0A';
  carrito.forEach(item => {
    texto += `${item.producto} - S/ ${item.precio}%0A`;
  });
  window.open(`https://wa.me/51999999999?text=${texto}`, '_blank');
}
