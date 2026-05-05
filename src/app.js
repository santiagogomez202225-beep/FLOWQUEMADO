export function saludar(nombre) {
  return "Hola " + nombre + ", bienvenido a aplicacion de Quemado";
}

export function estadoSistema() {
  return {
    estado: "activo",
    version: "1.0.0",
    mensaje: "Sistema Quemado funcionando correctamente",
  };
}

export function sumar(a, b) {
  const resultado = a + b;
  return "la suma de los numeros " + a + " + " + b + " es igual a " + resultado;
}

export function healthCheack () {
  return null;
}

// status:'ok',
//  timestape: new Date().toISOString(),
//  servicio: 'Streamflow API',
//  version: '1.0.0'