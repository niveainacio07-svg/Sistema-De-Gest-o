// ===== DADOS INICIAIS (SIMULANDO UM BANCO DE DADOS) =====
let equipamentos = JSON.parse(localStorage.getItem('equipamentos')) || [];
let emprestimos = JSON.parse(localStorage.getItem('emprestimos')) || [];
let manutencoes = JSON.parse(localStorage.getItem('manutencoes')) || [];

// Funções para manipulação de dados
function salvarEquipamentos() {
    localStorage.setItem('equipamentos', JSON.stringify(equipamentos));
}

function salvarEmprestimos() {
    localStorage.setItem('emprestimos', JSON.stringify(emprestimos));
}

function salvarManutencoes() {
    localStorage.setItem('manutencoes', JSON.stringify(manutencoes));
}