function capitalizarPalabras(str) {
  if (str === "") return "";
  return str
    .split(" ")
    .map(p => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}

console.log(capitalizarPalabras("hola mundo"));
console.log(capitalizarPalabras("make it real"));
console.log(capitalizarPalabras(""));
