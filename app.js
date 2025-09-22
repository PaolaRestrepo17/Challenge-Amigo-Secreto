let listaAmigos=[];

function agregarAmigo() {
    let nombreAmigo=document.getElementById('amigo').value;

    if (nombreAmigo =='') {
        alert('Por favor, inserte un nombre.') 
    }else{

        listaAmigos.push(nombreAmigo);
        limpiarCaja();
    }
    actualizarListaAmigos();
    return;
}

function limpiarCaja() {
    document.querySelector('#amigo').value ='';
}

function actualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    
    lista.innerHTML=''; //limpiar lista existente
    const elementosLista = [];

    for (let i = 0; i < listaAmigos.length; i++) {
        const li = document.createElement('li'); // crear <li>
        li.textContent = listaAmigos[i];         // asignar el texto
        elementosLista.push(li);                 // guardar el <li> en el array
    }
    lista.append(...elementosLista); //  agregar todos los <li> que tenga en el HTML

}

function sortearAmigo() {

    if (listaAmigos.length > 1) {  //asegurar que hay mas de 1 nombre y el array no esta vacio
        const indiceAleatorio=Math.floor(Math.random()*listaAmigos.length); //escpger indice aleatorio de acuerdo al tamaño de la lista
        const nombreElegido=listaAmigos[indiceAleatorio]; // guarda el nombre correspondiente al indice anterios

        const lista = document.getElementById('resultado');  

        lista.innerHTML = `el amigo secreto sorteado es: ${nombreElegido}`; 
       
    }else{
         alert('No hay suficientes nombres para sortear, ingrese más nombres')

    }
}
