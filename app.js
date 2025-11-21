function ex1(){
    let nome = document.getElementById("name").value;
    let idade =document.getElementById("idade").value;
    parte1.innerHTML = `Bem vindo ${nome}! Você tem ${idade} anos`;
    document.getElementById("name").value = ''
    document.getElementById("idade").value = ''
}

function ex2(){
    let idade2 =document.getElementById("idade2").value;
    let palavra = idade2>=18 ? "maior" : "menor";
    parte2.innerHTML = `Você é ${palavra} de idade`;
    document.getElementById("idade2").value = ''
}

function ex3(){
    let numero =document.getElementById("numero").value;
    let palavra = numero % 2 == 0? "par" : "ímpar";
    parte3.innerHTML = `O número digitado é ${palavra}`;
    document.getElementById("numero").value = ''
}

function ex4(){
    let temperatura = document.getElementById("temperatura").value;
    let temperaturaAlterada = (temperatura* 9/5) + 32;
    parte4.innerHTML = `${temperatura}ºC é igual á ${temperaturaAlterada}ºF`;
    document.getElementById("temperatura").value = ''
}

function ex5(){
    let soma1 = document.getElementById("soma1").value;
    let soma2 = document.getElementById("soma2").value;
    let soma = Number(soma1) + Number(soma2);
    parte5.innerHTML = `O resultado da soma dos números é: ${soma}`;
    document.getElementById("soma1").value = ''
    document.getElementById("soma2").value = ''

}

function ex6(){
    let média1 = Number(document.getElementById("média1").value);
    let média2 = Number(document.getElementById("média2").value);
    let média3 = Number(document.getElementById("média3").value);
    let média = (média1+média2+média3)/3;
    parte6.innerHTML = `A média das notas são ${média}`;
    document.getElementById("média1").value = ''
    document.getElementById("média2").value = ''
    document.getElementById("média3").value = ''

}

function ex7(){
    let limite = Number(document.getElementById("contagem").value)
    let palavra = limite%2 == 0? " sem contar o próprio:" : ":"
    if(limite>2){
    parte7.innerHTML = `Os números pares até o ${limite}${palavra}`
    let contador = 2;
    while(contador<limite){
    parte7.innerHTML+= `${contador} `
    contador=contador+2
    }
    }
    else if(limite<=2){
    parte7.innerHTML = `O número não tem número par antes dele`}
    document.getElementById("contagem").value = ''
}

function ex8(){
    let tabuada = Number(document.getElementById("tabuada").value)
    let contador = 1;
    let campo = document.getElementById("parte8")
    while(contador<=10){
        campo.innerHTML += `${contador}X${tabuada}= ${contador*tabuada}<br>`
        contador ++
    }
    document.getElementById("tabuada").value = ''

}

function ex9(){
    let nome1 = document.getElementById("nome1").value
    let nome2 = document.getElementById("nome2").value
    let nome3 = document.getElementById("nome3").value
    let nome4 = document.getElementById("nome4").value
    let nome5 = document.getElementById("nome5").value
    let lista =[nome1, nome2, nome3, nome4, nome5]

    parte9.innerHTML = `${lista}`
    document.getElementById("nome1").value = ''
    document.getElementById("nome2").value = ''
    document.getElementById("nome3").value = ''
    document.getElementById("nome4").value = ''
    document.getElementById("nome5").value = ''
}

function ex10(){
    let pessoa = {
        nome: document.getElementById("objetoNome").value,
        idade: Number(document.getElementById("objetoIdade").value),
        cidade: document.getElementById("objetoCidade").value
    }
    parte10.innerHTML = ` 
    <p>Seu nome: ${pessoa.nome}</p>
    <p>Sua idade: ${pessoa.idade}</p>
    <p>Sua cidade: ${pessoa.cidade}</p>`
    document.getElementById("objetoNome").value = ''
    document.getElementById("objetoIdade").value = ''
    document.getElementById("objetoCidade").value = ''
}