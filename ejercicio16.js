function capitalizar(str) {
  if (str === "") return "";
  return str[0].toUpperCase() + str.slice(1);
}

console.log(capitalizar("pedro"));
console.log(capitalizar("hola mundo"));
console.log(capitalizar(""));
