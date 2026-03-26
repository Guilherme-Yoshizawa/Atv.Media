document.getElementById('formulario').addEventListener('submit', function(event) {
   event.preventDefault();
   let nota1 = document.getElementById('nota1').value;
   let nota2 = document.getElementById('nota2').value;
   let nota3 = document.getElementById('nota3').value;
   let resultado = document.getElementById('resultado');
   if (nota1 === '' || nota2 === '' || nota3 === '') {
       resultado.innerHTML = 'Erro: Preencha todas as notas!';
       return;
   }
   nota1 = parseFloat(nota1);
   nota2 = parseFloat(nota2);
   nota3 = parseFloat(nota3);
   if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
       resultado.innerHTML = 'Erro: As notas devem ser números!';
       return;
   }
   if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10 || nota3 < 0 || nota3 > 10) {
       resultado.innerHTML = 'Erro: As notas devem estar entre 0 e 10!';
       return;
   }
   let media = (nota1 + nota2 + nota3) / 3;
   let status = '';
   if (media >= 7) {
       status = 'Aprovado';
   } else if (media >= 5) {
       status = 'Recuperação';
   } else {
       status = 'Reprovado';
   }
   resultado.innerHTML = `<strong>Média: ${status}`;
});