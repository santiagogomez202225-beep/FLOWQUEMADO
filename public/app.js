const VERSION = '1.2.0';

function saludar(nombre) {
    return `hola ${nombre}, bienvenido a quemado`;
}

function healthCheck() {
    return {
        status: 'ok',
        version: VERSION,
        timestamp: new Date().toISOString(),
        mensaje: 'sistema quemado funcionando correctamente'
    };
}

function verificarSistema() {
    const resultado = healthCheck();
    const statusDiv = document.getElementById('status');
    statusDiv.textContent = `${resultado.mensaje} | ${resultado.timestamp}`;
    statusDiv.style.color = '#009b4c';
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('version').textContent = `v${VERSION}`;
    verificarSistema();
});