cartaPizzas = [
    {
        "nombre" : "hawaiana",
        "precio" : 9.50,
        "ingredientes" : ["tomate", "mozarella", "piña", "doble de york"],
        "masa" : ["fina", "normal"],
        "novedad" : false,
        "oferta" : true,
        "imagen" : "/img/hawaiana.png"
    },
    {
        "nombre" : "barbacoa",
        "precio" : 11.50,
        "ingredientes" : ["tomate", "mozarella", "bacon", "pollo", "salsa barbacoa", "doble carne vacuno"],
        "masa" : ["normal"],
        "novedad" : true,
        "oferta" : false,
        "imagen" : "/img/barbacoa.png"
    },
    {
        "nombre" : "Bacon crispy",
        "precio" : 10.50,
        "ingredientes" : ["tomate", "mozarella", "bacon", "bacon crispy", "salsa barbacoa"],
        "masa" : ["fina","normal"],
        "novedad" : true,
        "oferta" : true,
        "imagen" : "/img/baconcrispy.png"
    },
    {
        "nombre" : "Carbonara",
        "precio" : 10.50,
        "ingredientes" : ["tomate", "mozarella", "doble bacon", "champiñón", "salsa carbonara"],
        "masa" : ["fina","normal", "integral"],
        "novedad" : true,
        "oferta" : true,
        "imagen" : "/img/carbonara.png"
    }
];

pizzasCompradas = [];

function arrayToLista(array) {
    let lista = document.createElement("ul")
    array.forEach(elemento => {
        let li = document.createElement("li")
        let elementoHTML = document.createElement("p")
        elementoHTML.innerHTML = elemento
        li.appendChild(elementoHTML)
        lista.appendChild(li)
    })
    return lista
}

function arrayToP(array) {
    let p = document.createElement("p")
    p.innerHTML = array.join(", ")
    return p
}

function mostrarPizzas() {
    var lista = document.querySelector("listadoPizzas")
    cartaPizzas.forEach(pizza => {
        let li = document.createElement("li")

        let h3 = document.createElement("h3")
        h3.innerHTML = pizza.nombre
        li.appendChild(h3)

        let precio = document.createElement("p")
        precio.innerHTML = "Precio: " + pizza.precio
        li.appendChild(precio)

        let tituloIngredientes = document.createElement("p")
        tituloIngredientes.innerHTML = "Ingredientes:"
        li.appendChild(tituloIngredientes)
        
        li.appendChild(arrayToP(pizza.ingredientes))

        let tituloMasas = document.createElement("p")
        tituloMasas.innerHTML = "Masas:"
        li.appendChild(tituloMasas)
        
        li.appendChild(arrayToP(pizza.masa))

        let botonCompra = document.createElement("button")
        botonCompra.innerHTML = "Comprar"
        botonCompra.id = pizza.nombre
        li.appendChild(botonCompra)

        document.getElementById("listadoPizzas").appendChild(li)
    });

    let botonesCompra = document.getElementsByTagName("button")
    Array.from(botonesCompra).forEach(boton => {
        boton.addEventListener("click", () => {
            pizzasCompradas.push(boton.id)
        })
    })
}

mostrarPizzas()