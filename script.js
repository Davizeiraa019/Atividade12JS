// Exercício 1: .forEach() — Exibição de Logs do Sistema
// Objetivo: Percorrer uma lista para executar uma ação direta (exibição no console), sem precisar criar um
// novo array.
// Contexto: Você precisa exibir no painel de monitoramento os status dos servidores da empresa.
// Dados base:


// Tarefas:
// 1. Utilize o método .forEach() para percorrer a lista servidores .
// 2. Para cada servidor, exiba no console: "Servidor: [nome] - Status: [status]" .
// 3. Dentro do mesmo .forEach() , adicione um if : se o uso de cpu for maior que 80 , exiba
// imediatamente a mensagem "ALERTA: Alto consumo de CPU no [nome]!" .

const servidores = [
    { nome: "Servidor Web", status: "Online", cpu: 45 },
    { nome: "Banco de Dados", status: "Online", cpu: 78 },
    { nome: "Servidor de Backup", status: "Offline", cpu: 0 },
    { nome: "API Pagamentos", status: "Online", cpu: 92 }
];

servidores.forEach(servidores => {
    console.log('O nome do servidor é', servidores.nome,
        'o status do servidor é', servidores.status
    ); if (servidores.cpu > 80) console.log('ALERTA: Alto consumo de CPU na', servidores.nome);

});

// Exercício 2: .map() — Reajuste de Preços no E-commerce 
// Objetivo: Transformar os elementos de uma lista e gerar um novo array modificado, 
// mantendo a lista original intacta. 
// Contexto: A loja de informática vai aplicar um aumento de 10% nos preços de todos os 
// periféricos devido à alta do dólar. 


// Tarefas: 
// 1. Utilize o método .map() para criar uma nova lista chamada produtosReajustados . 
// 2. Cada objeto na nova lista deve manter o mesmo nome , mas ter o preco multiplicado por 1.10 (aumento de 10%). 
// 3. Exiba no console a lista original ( produtos ) e a nova lista ( produtosReajustados ) 
// para comprovar que a original não foi alterada. 

// Dados base:

const produtos = [
    { nome: "Mouse Gamer", preco: 150 },
    { nome: "Teclado Mecânico", preco: 300 },
    { nome: "Headset USB", preco: 200 },
    { nome: "Mousepad XL", preco: 80 }
];

const produtosReajustados = produtos.map((prod) => {
    return {nomeNovo: prod.nome, valor: prod.preco * 1.1}
});
console.log('Lista original', produtos);
console.log('Lista nova', produtosReajustados);


// Exercício 3: .filter() — Triagem de Candidatos 
// Objetivo: Criar uma nova lista contendo apenas os itens que atendem a uma ou mais condições lógicas. 
// Contexto: O setor de RH precisa filtrar os candidatos aprovados na etapa técnica para uma vaga de Desenvolvedor Júnior. 

// Tarefas: 
// 1. Utilize o método .filter() para gerar uma nova lista chamada aprovados . 2. 
// O critério de aprovação é: ter notaTecnica maior ou igual a 7.0 E ( && ) possuiPortfolio igual a true . 
// 3. Exiba no console a lista aprovados . 

const candidatos = [ 
{ nome: "Lucas", notaTecnica: 8.5, possuiPortfolio: true }, 
{ nome: "Mariana", notaTecnica: 6.0, possuiPortfolio: true }, 
{ nome: "Pedro", notaTecnica: 9.0, possuiPortfolio: false }, 
{ nome: "Juliana", notaTecnica: 7.5, possuiPortfolio: true }, 
{ nome: "Rafael", notaTecnica: 5.5, possuiPortfolio: false } 
]; 

const aprovados = candidatos.filter((fulanos) =>{
    return fulanos.notaTecnica >= 7 && fulanos.possuiPortfolio === true    
});
console.log('Essa é a lista dos aprovados', aprovados);

// Exercício 4: .find() — Busca de Usuário por ID 
// Objetivo: Localizar e retornar o primeiro objeto exato que corresponda a um identificador único. 
// Técnico em Informática — Métodos de Arrays em JavaScript Page 2 of 4
// Contexto: Um sistema de suporte técnico precisa localizar a ficha de um cliente específico pelo seu 
// código de matrícula para abrir um chamado. 

// Tarefas: 
// 1. Crie uma variável idBuscado = 103 . 
// 2. Utilize o método .find() para buscar o cliente cujo id seja igual a idBuscado e 
// salve o resultado na variável clienteEncontrado . 

// 3. Faça uma verificação com if : se clienteEncontrado existir, 
// exiba "Cliente localizado: [nome] - Plano: [plano]" . Caso contrário ( undefined ), 
// exiba "Cliente não encontrado no sistema." . 
// 4. Teste extra: Altere idBuscado para 999 e rode o código novamente para validar o tratamento de erro. 

const clientes = [ 
{ id: 101, nome: "Empresa Alpha", plano: "Básico" }, 
{ id: 102, nome: "Tech Solutions", plano: "Enterprise" }, 
{ id: 103, nome: "Comércio Silva", plano: "Pro" }, 
{ id: 104, nome: "Inova Web", plano: "Enterprise" } 
]; 

const idBuscado = 145;
const clienteEncontrado = clientes.find((buscado)=>
    buscado.id === idBuscado);

if (clienteEncontrado) console.log('Cliente Localizado', clienteEncontrado.nome);
else console.log('Cliente não encontrado');












