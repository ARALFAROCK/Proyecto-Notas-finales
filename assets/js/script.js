function pedirNotas() {
    const resultado = document.getElementById("resultado");

    let tabla = `
        <table>
            <thead>
                <tr>
                    <th>Ramo</th>
                    <th>Nota 1</th>
                    <th>Nota 2</th>
                    <th>Nota 3</th>
                    <th>Promedio</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let i = 1; i <= 3; i++) {
        let ramo = "";
        if (i === 1) {
            ramo = "HTML"
        }
        else if (i === 2) {
            ramo = "CSS"

        }
        else {
            ramo = "JavaScript"
        }

        let nota1 = parseFloat(prompt("Ingrese la nota 1 de " + ramo));
        let nota2 = parseFloat(prompt("Ingrese la nota 2 de " + ramo));
        let nota3 = parseFloat(prompt("Ingrese la nota 3 de " + ramo));

        let promedio = (nota1 + nota2 + nota3) / 3;

        tabla += `
            <tr>
                <td>${ramo}</td>
                <td>${nota1}</td>
                <td>${nota2}</td>
                <td>${nota3}</td>
                <td>${promedio.toFixed(2)}</td>
            </tr>
        `;
    }

    tabla += `
            </tbody>
        </table>
    `;

    resultado.innerHTML = tabla;
}