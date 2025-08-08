const texto = "Fuerzas, yo a finales de mayo y principios de junio, mi novia después de 5 años juntos, dejo de amarme, en el mismo día , en el mismo día que me operaron del corazón." 
+               "Pero acá estoy, intentando seguir delante, no te desanimes y lucha, por ti.";

const PalabrasVacias = ["la", "de", "un", "a", "y", "una", "me", "es", "he", "eh", "hay", "con", "del", "yo", "mi", "en", "que", "por", "el", "pero", "no", "te"];

function limpiezaTexto(texto) {
  return texto
    .toLowerCase() // Cambia el texto a minúsculas
    .replace(/[^\p{L}\s]/gu, '') // Elimina caracteres especiales
    .split(/\s+/) // Separa por espacios en blanco, sin importar si hay uno o varios espacios seguidos
    .filter(palabra => palabra && !PalabrasVacias.includes(palabra)) // filtra palabras vacías
    .join(' '); // Une los elementos de un arreglo en una sola cadena
}

const textoLimpio = limpiezaTexto(texto);

console.log("Texto original:");
console.log(texto);
console.log("\nTexto limpio:");
console.log(textoLimpio);
