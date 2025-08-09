// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Agregar nombres: Los usuarios escribirán el nombre de un amigo en un campo de texto y lo agregarán a una lista visible al hacer clic en "Adicionar".

// Validar entrada: Si el campo de texto está vacío, el programa mostrará una alerta pidiendo un nombre válido.

// Visualizar la lista: Los nombres ingresados aparecerán en una lista debajo del campo de entrada.

// Sorteo aleatorio: Al hacer clic en el botón "Sortear Amigo", se seleccionará aleatoriamente un nombre de la lista y se mostrará en la página.

let nombres_amigos = [];

function agregarAmigo() {
    const input_amigo = document.getElementById('amigo');
    const nombre_amigo = input_amigo.value.trim();

    if (input_amigo === "") {
        alert("El campo no puede estar vacio");
        return;
    }
    console.log(nombre_amigo);
    nombres_amigos.push(nombre_amigo);
    console.log(nombres_amigos);
    input_amigo.value = "";
    input_amigo.focus();
    mostrar_lista();
}

function mostrar_lista() {
    const lista_amigos = document.getElementById("listaAmigos");
    lista_amigos.innerHTML = "";
    nombres_amigos.forEach(amigo => {
        const li = document.createElement('li');
        li.textContent = amigo;
        lista_amigos.appendChild(li);
    });
}

function sortearAmigo() {
    
    if(nombres_amigos.length === 0) {
        alert('No hay amigos para hacer el sorteo')
        return; 
    }
    
    let indice_aleatorio = Math.floor(Math.random()* nombres_amigos.length);
    
    let amigo_aleatorio = nombres_amigos[indice_aleatorio];
    
    let texto_resultado = document.getElementById("resultado")
    
    texto_resultado.innerHTML = amigo_aleatorio;
    
    console.log(amigo_aleatorio);
}