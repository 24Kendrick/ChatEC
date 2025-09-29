var socket = io.connect('http://localhost:4000');
var persona = document.getElementById('persona');
var panelBienvenida = document.getElementById('panelBienvenida');
var usuario = document.getElementById('usuario');
var mensaje = document.getElementById('mensaje');
var botonEnviar = document.getElementById('enviar');
var escribirMensaje = document.getElementById('escribiendo-mensaje');
var output = document.getElementById('output');

botonEnviar.addEventListener('click', function(){
	if(mensaje.value){
		socket.emit('chat', {
			mensaje: mensaje.value,
			usuario: usuario.value
		});
	}
	mensaje.value = '';
});

mensaje.addEventListener('keyup', function(){
	if(persona.value){
		socket.emit('typing', {
			nombre: usuario.value,
			texto: mensaje.value
		});
	}
});

socket.on('chat', function(data){
	escribirMensaje.innerHTML = '';
	output.innerHTML += '<p><strong>' + data.usuario + ':</strong> ' + data.mensaje + '</p>';
});

socket.on('typing', function(data){
	if(data.texto){
		escribirMensaje.innerHTML = '<p><em>' + data.nombre + ' esta escribiendo un mensaje...</em></p>';
	}else{
		escribirMensaje.innerHTML = '';
	}
});

function ingresarAlChat(){
	if(persona.value){
		panelBienvenida.style.display = "none";
		var appChat = document.getElementById('app-chat');
		appChat.style.display = "block";
		var nombreUsuario = persona.value;
		usuario.value = nombreUsuario;
		usuario.readOnly = true;
	}
}
