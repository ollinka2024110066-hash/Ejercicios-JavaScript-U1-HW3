function transcribir(str) {
  let resultado = "";
  for (let letra of str) {
    if (letra === "G") resultado += "C";
    else if (letra === "C") resultado += "G";
    else if (letra === "T") resultado += "A";
    else if (letra === "A") resultado += "U";
  }
  return resultado;
}

console.log(transcribir("ACGT"));
console.log(transcribir("ACGTGGTCTTAA"));
