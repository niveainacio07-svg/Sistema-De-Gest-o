// ===== ELEMENTOS DA INTERFACE =====
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const modalEquipamento = document.getElementById('modal-equipamento');
const modalEmprestimo = document.getElementById('modal-emprestimo');
const modalManutencao = document.getElementById('modal-manutencao');
const modalDevolucao = document.getElementById('modal-devolucao');
const formEquipamento = document.getElementById('form-equipamento');
const formEmprestimo = document.getElementById('form-emprestimo');
const formManutencao = document.getElementById('form-manutencao');
const formDevolucao = document.getElementById('form-devolucao');

// ===== NAVEGAÇÃO ENTRE PÁGINAS =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        
        // Atualiza a navegação
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        link.classList.add('active');
        
        // Mostra a página correspondente
        pages.forEach(page => page.classList.remove('active'));
        document.getElementById(pageId).classList.add('active');
        
        // Atualiza os dados se necessário
        if (pageId === 'dashboard') {
            atualizarDashboard();
        } else if (pageId === 'equipamentos') {
            carregarEquipamentos();
        } else if (pageId === 'emprestimos') {
            carregarEmprestimos();
        } else if (pageId === 'manutencoes') {
            carregarManutencoes();
        } else if (pageId === 'relatorios') {
            // Nada a carregar inicialmente para relatórios
        }
    });
});

// ===== MODAL DE EQUIPAMENTO =====
document.getElementById('btn-novo-equipamento').addEventListener('click', () => {
    abrirModalEquipamento();
});

document.querySelectorAll('.close, #btn-cancelar-equipamento').forEach(btn => {
    btn.addEventListener('click', () => {
        modalEquipamento.classList.remove('active');
    });
});

formEquipamento.addEventListener('submit', (e) => {
    e.preventDefault();
    salvarEquipamento();
});

// ===== MODAL DE EMPRÉSTIMO =====
document.getElementById('btn-novo-emprestimo').addEventListener('click', () => {
    abrirModalEmprestimo();
});

document.querySelectorAll('.close, #btn-cancelar-emprestimo').forEach(btn => {
    btn.addEventListener('click', () => {
        modalEmprestimo.classList.remove('active');
    });
});

formEmprestimo.addEventListener('submit', (e) => {
    e.preventDefault();
    salvarEmprestimo();
});

// ===== MODAL DE MANUTENÇÃO =====
document.getElementById('btn-nova-manutencao').addEventListener('click', () => {
    abrirModalManutencao();
});

document.querySelectorAll('.close, #btn-cancelar-manutencao').forEach(btn => {
    btn.addEventListener('click', () => {
        modalManutencao.classList.remove('active');
    });
});

formManutencao.addEventListener('submit', (e) => {
    e.preventDefault();
    salvarManutencao();
});

// ===== MODAL DE DEVOLUÇÃO =====
document.querySelectorAll('.close, #btn-cancelar-devolucao').forEach(btn => {
    btn.addEventListener('click', () => {
        modalDevolucao.classList.remove('active');
    });
});

formDevolucao.addEventListener('submit', (e) => {
    e.preventDefault();
    registrarDevolucao();
});

// ===== RELATÓRIOS =====
document.querySelectorAll('.relatorio-opcao button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const relatorio = e.target.closest('.relatorio-opcao').getAttribute('data-relatorio');
        gerarRelatorio(relatorio);
    });
});

document.querySelectorAll('.relatorio-opcao').forEach(opcao => {
    opcao.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') {
            const relatorio = opcao.getAttribute('data-relatorio');
            gerarRelatorio(relatorio);
        }
    });
});

document.getElementById('btn-imprimir-relatorio').addEventListener('click', () => {
    imprimirRelatorio();
});

// ===== FUNÇÕES PARA EQUIPAMENTOS =====
function abrirModalEquipamento(equipamento = null) {
    const titulo = document.getElementById('modal-equipamento-titulo');
    
    if (equipamento) {
        titulo.textContent = 'Editar Equipamento';
        document.getElementById('equipamento-id').value = equipamento.id;
        document.getElementById('equipamento-codigo').value = equipamento.codigo;
        document.getElementById('equipamento-nome').value = equipamento.nome;
        document.getElementById('equipamento-categoria').value = equipamento.categoria;
        document.getElementById('equipamento-numero-serie').value = equipamento.numeroSerie || '';
        document.getElementById('equipamento-estado').value = equipamento.estado || 'Bom';
        document.getElementById('equipamento-localizacao').value = equipamento.localizacao || '';
        document.getElementById('equipamento-status').value = equipamento.status;
        document.getElementById('equipamento-observacoes').value = equipamento.observacoes || '';
    } else {
        titulo.textContent = 'Novo Equipamento';
        formEquipamento.reset();
        document.getElementById('equipamento-id').value = '';
        // Gerar código automático se for um novo equipamento
        document.getElementById('equipamento-codigo').value = 'EQ' + Math.floor(1000 + Math.random() * 9000);
        document.getElementById('equipamento-estado').value = 'Bom';
        document.getElementById('equipamento-status').value = 'Disponível';
    }
    
    modalEquipamento.classList.add('active');
}

function salvarEquipamento() {
    const id = document.getElementById('equipamento-id').value;
    const codigo = document.getElementById('equipamento-codigo').value;
    const nome = document.getElementById('equipamento-nome').value;
    const categoria = document.getElementById('equipamento-categoria').value;
    const numeroSerie = document.getElementById('equipamento-numero-serie').value;
    const estado = document.getElementById('equipamento-estado').value;
    const localizacao = document.getElementById('equipamento-localizacao').value;
    const status = document.getElementById('equipamento-status').value;
    const observacoes = document.getElementById('equipamento-observacoes').value;
    
    // Validar se o código já existe (em caso de novo equipamento)
    if (!id) {
        const codigoExistente = equipamentos.find(eq => eq.codigo === codigo);
        if (codigoExistente) {
            alert('Já existe um equipamento com este código. Por favor, utilize um código único.');
            return;
        }
    }
    
    if (id) {
        // Editar equipamento existente
        const index = equipamentos.findIndex(eq => eq.id == id);
        if (index !== -1) {
            equipamentos[index] = { 
                ...equipamentos[index],
                codigo, 
                nome, 
                categoria, 
                numeroSerie, 
                estado, 
                localizacao, 
                status,
                observacoes
            };
        }
    } else {
        // Adicionar novo equipamento
        const novoId = equipamentos.length > 0 ? Math.max(...equipamentos.map(eq => eq.id)) + 1 : 1;
        equipamentos.push({ 
            id: novoId, 
            codigo, 
            nome, 
            categoria, 
            numeroSerie, 
            estado, 
            localizacao, 
            status,
            observacoes
        });
    }
    
    // Salvar no localStorage
    salvarEquipamentos();
    
    // Fechar modal e atualizar a tabela
    modalEquipamento.classList.remove('active');
    carregarEquipamentos();
    atualizarDashboard();
    
    alert('Equipamento salvo com sucesso!');
}

function carregarEquipamentos() {
    const tabela = document.getElementById('tabela-equipamentos').querySelector('tbody');
    tabela.innerHTML = '';
    
    const termoBusca = document.getElementById('busca-equipamento').value.toLowerCase();
    const filtroCategoria = document.getElementById('filtro-categoria').value;
    const filtroStatus = document.getElementById('filtro-status').value;
    
    let equipamentosFiltrados = equipamentos.filter(equipamento => {
        const atendeBusca = termoBusca === '' || 
            equipamento.codigo.toLowerCase().includes(termoBusca) ||
            equipamento.nome.toLowerCase().includes(termoBusca) ||
            (equipamento.numeroSerie && equipamento.numeroSerie.toLowerCase().includes(termoBusca));
        
        const atendeCategoria = filtroCategoria === '' || equipamento.categoria === filtroCategoria;
        const atendeStatus = filtroStatus === '' || equipamento.status === filtroStatus;
        
        return atendeBusca && atendeCategoria && atendeStatus;
    });
    
    if (equipamentosFiltrados.length === 0) {
        tabela.innerHTML = '<tr><td colspan="8" style="text-align: center;">Nenhum equipamento encontrado</td></tr>';
        return;
    }
    
    equipamentosFiltrados.forEach(equipamento => {
        const tr = document.createElement('tr');
        
        // Determinar a classe de status
        let statusClass = '';
        switch(equipamento.status) {
            case 'Disponível': statusClass = 'status-disponivel'; break;
            case 'Em uso': statusClass = 'status-emuso'; break;
            case 'Em manutenção': statusClass = 'status-manutencao'; break;
            case 'Descartado': statusClass = 'status-descartado'; break;
        }
        
        tr.innerHTML = `
            <td>${equipamento.codigo}</td>
            <td>${equipamento.nome}</td>
            <td>${equipamento.categoria}</td>
            <td>${equipamento.numeroSerie || 'N/A'}</td>
            <td>${equipamento.estado || 'N/A'}</td>
            <td>${equipamento.localizacao || 'N/A'}</td>
            <td><span class="status-badge ${statusClass}">${equipamento.status}</span></td>
            <td>
                <button class="btn btn-primary btn-sm btn-editar-equipamento" data-id="${equipamento.id}">Editar</button>
                <button class="btn btn-danger btn-sm btn-excluir-equipamento" data-id="${equipamento.id}">Excluir</button>
            </td>
        `;
        
        tabela.appendChild(tr);
    });
    
    // Adicionar eventos aos botões
    document.querySelectorAll('.btn-editar-equipamento').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const equipamento = equipamentos.find(eq => eq.id == id);
            if (equipamento) {
                abrirModalEquipamento(equipamento);
            }
        });
    });
    
    document.querySelectorAll('.btn-excluir-equipamento').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const equipamento = equipamentos.find(eq => eq.id == id);
            
            // Verificar se o equipamento está em uso ou em manutenção
            if (equipamento.status === 'Em uso') {
                alert('Não é possível excluir um equipamento que está em uso. Registre a devolução primeiro.');
                return;
            }
            
            if (equipamento.status === 'Em manutenção') {
                alert('Não é possível excluir um equipamento que está em manutenção.');
                return;
            }
            
            if (confirm('Tem certeza que deseja excluir este equipamento?')) {
                equipamentos = equipamentos.filter(eq => eq.id != id);
                salvarEquipamentos();
                carregarEquipamentos();
                atualizarDashboard();
                alert('Equipamento excluído com sucesso!');
            }
        });
    });
}

// ===== FUNÇÕES PARA EMPRÉSTIMOS =====
function abrirModalEmprestimo(emprestimo = null) {
    const titulo = document.getElementById('modal-emprestimo-titulo');
    const equipamentoSelect = document.getElementById('emprestimo-equipamento');
    
    // Limpar e preencher o select de equipamentos disponíveis
    equipamentoSelect.innerHTML = '<option value="">Selecione um equipamento disponível...</option>';
    equipamentos.filter(eq => eq.status === 'Disponível').forEach(equipamento => {
        const option = document.createElement('option');
        option.value = equipamento.id;
        option.textContent = `${equipamento.codigo} - ${equipamento.nome}`;
        equipamentoSelect.appendChild(option);
    });
    
    if (emprestimo) {
        titulo.textContent = 'Editar Empréstimo';
        document.getElementById('emprestimo-id').value = emprestimo.id;
        document.getElementById('emprestimo-equipamento').value = emprestimo.equipamentoId;
        document.getElementById('emprestimo-responsavel').value = emprestimo.responsavel;
        document.getElementById('emprestimo-departamento').value = emprestimo.departamento;
        document.getElementById('emprestimo-data-retirada').value = emprestimo.dataRetirada;
        document.getElementById('emprestimo-data-previsao').value = emprestimo.dataPrevisao;
        document.getElementById('emprestimo-observacoes').value = emprestimo.observacoes || '';
    } else {
        titulo.textContent = 'Novo Empréstimo';
        formEmprestimo.reset();
        document.getElementById('emprestimo-id').value = '';
        // Definir data atual como padrão
        const hoje = new Date().toISOString().split('T')[0];
        document.getElementById('emprestimo-data-retirada').value = hoje;
        
        // Definir previsão de devolução para 7 dias à frente
        const previsao = new Date();
        previsao.setDate(previsao.getDate() + 7);
        document.getElementById('emprestimo-data-previsao').value = previsao.toISOString().split('T')[0];
    }
    
    modalEmprestimo.classList.add('active');
}

function salvarEmprestimo() {
    const id = document.getElementById('emprestimo-id').value;
    const equipamentoId = document.getElementById('emprestimo-equipamento').value;
    const responsavel = document.getElementById('emprestimo-responsavel').value;
    const departamento = document.getElementById('emprestimo-departamento').value;
    const dataRetirada = document.getElementById('emprestimo-data-retirada').value;
    const dataPrevisao = document.getElementById('emprestimo-data-previsao').value;
    const observacoes = document.getElementById('emprestimo-observacoes').value;
    
    if (!equipamentoId) {
        alert('Por favor, selecione um equipamento.');
        return;
    }
    
    const equipamento = equipamentos.find(eq => eq.id == equipamentoId);
    if (!equipamento) {
        alert('Equipamento não encontrado.');
        return;
    }
    
    if (equipamento.status !== 'Disponível') {
        alert('Este equipamento não está disponível para empréstimo.');
        return;
    }
    
    if (id) {
        // Editar empréstimo existente
        const index = emprestimos.findIndex(emp => emp.id == id);
        if (index !== -1) {
            emprestimos[index] = { 
                ...emprestimos[index],
                equipamentoId: parseInt(equipamentoId),
                responsavel,
                departamento,
                dataRetirada,
                dataPrevisao,
                observacoes
            };
        }
    } else {
        // Adicionar novo empréstimo
        const novoId = emprestimos.length > 0 ? Math.max(...emprestimos.map(emp => emp.id)) + 1 : 1;
        emprestimos.push({ 
            id: novoId,
            equipamentoId: parseInt(equipamentoId),
            responsavel,
            departamento,
            dataRetirada,
            dataPrevisao,
            dataDevolucao: null,
            estadoDevolucao: null,
            observacoes,
            status: 'Ativo'
        });
        
        // Atualizar status do equipamento
        equipamento.status = 'Em uso';
        salvarEquipamentos();
    }
    
    // Salvar no localStorage
    salvarEmprestimos();
    
    // Fechar modal e atualizar a tabela
    modalEmprestimo.classList.remove('active');
    carregarEmprestimos();
    atualizarDashboard();
    
    alert('Empréstimo registrado com sucesso!');
}

function carregarEmprestimos() {
    const tabela = document.getElementById('tabela-emprestimos').querySelector('tbody');
    tabela.innerHTML = '';
    
    const filtroStatus = document.getElementById('filtro-status-emprestimo').value;
    
    let emprestimosFiltrados = emprestimos;
    if (filtroStatus) {
        emprestimosFiltrados = emprestimos.filter(emp => emp.status === filtroStatus);
    }
    
    if (emprestimosFiltrados.length === 0) {
        tabela.innerHTML = '<tr><td colspan="7" style="text-align: center;">Nenhum empréstimo encontrado</td></tr>';
        return;
    }
    
    emprestimosFiltrados.forEach(emprestimo => {
        const equipamento = equipamentos.find(eq => eq.id == emprestimo.equipamentoId);
        if (!equipamento) return;
        
        const tr = document.createElement('tr');
        
        // Verificar se está atrasado
        let statusText = emprestimo.status;
        let statusClass = '';
        
        if (emprestimo.status === 'Ativo') {
            const hoje = new Date();
            const previsao = new Date(emprestimo.dataPrevisao);
            if (hoje > previsao) {
                statusText = 'Atrasado';
                statusClass = 'status-descartado';
            } else {
                statusText = 'Ativo';
                statusClass = 'status-emuso';
            }
        } else if (emprestimo.status === 'Finalizado') {
            statusClass = 'status-disponivel';
        }
        
        tr.innerHTML = `
            <td>${equipamento.codigo} - ${equipamento.nome}</td>
            <td>${emprestimo.responsavel} (${emprestimo.departamento})</td>
            <td>${formatarData(emprestimo.dataRetirada)}</td>
            <td>${formatarData(emprestimo.dataPrevisao)}</td>
            <td>${emprestimo.dataDevolucao ? formatarData(emprestimo.dataDevolucao) : 'Pendente'}</td>
            <td><span class="status-badge ${statusClass}">${statusText}</span></td>
            <td>
                ${emprestimo.status === 'Ativo' ? 
                    `<button class="btn btn-success btn-sm btn-devolver" data-id="${emprestimo.id}">Devolver</button>` : 
                    ''
                }
                <button class="btn btn-primary btn-sm btn-detalhes-emprestimo" data-id="${emprestimo.id}">Detalhes</button>
            </td>
        `;
        
        tabela.appendChild(tr);
    });
    
    // Adicionar eventos aos botões
    document.querySelectorAll('.btn-devolver').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const emprestimo = emprestimos.find(emp => emp.id == id);
            if (emprestimo) {
                abrirModalDevolucao(emprestimo);
            }
        });
    });
    
    document.querySelectorAll('.btn-detalhes-emprestimo').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const emprestimo = emprestimos.find(emp => emp.id == id);
            if (emprestimo) {
                // Aqui você pode implementar a exibição de detalhes do empréstimo
                alert(`Detalhes do empréstimo:\nEquipamento: ${equipamentos.find(eq => eq.id == emprestimo.equipamentoId).nome}\nResponsável: ${emprestimo.responsavel}\nData de Retirada: ${formatarData(emprestimo.dataRetirada)}\nPrevisão de Devolução: ${formatarData(emprestimo.dataPrevisao)}${emprestimo.dataDevolucao ? '\nData de Devolução: ' + formatarData(emprestimo.dataDevolucao) : ''}${emprestimo.observacoes ? '\nObservações: ' + emprestimo.observacoes : ''}`);
            }
        });
    });
}

function abrirModalDevolucao(emprestimo) {
    const equipamento = equipamentos.find(eq => eq.id == emprestimo.equipamentoId);
    if (!equipamento) return;
    
    document.getElementById('devolucao-id').value = emprestimo.id;
    document.getElementById('devolucao-equipamento').value = `${equipamento.codigo} - ${equipamento.nome}`;
    document.getElementById('devolucao-responsavel').value = `${emprestimo.responsavel} (${emprestimo.departamento})`;
    document.getElementById('devolucao-data-retirada').value = formatarData(emprestimo.dataRetirada);
    
    // Definir data atual como padrão para devolução
    const hoje = new Date().toISOString().split('T')[0];
    document.getElementById('devolucao-data-devolucao').value = hoje;
    
    modalDevolucao.classList.add('active');
}

function registrarDevolucao() {
    const id = document.getElementById('devolucao-id').value;
    const dataDevolucao = document.getElementById('devolucao-data-devolucao').value;
    const estado = document.getElementById('devolucao-estado').value;
    const observacoes = document.getElementById('devolucao-observacoes').value;
    
    const emprestimo = emprestimos.find(emp => emp.id == id);
    if (!emprestimo) return;
    
    // Atualizar empréstimo
    emprestimo.dataDevolucao = dataDevolucao;
    emprestimo.estadoDevolucao = estado;
    emprestimo.status = 'Finalizado';
    if (observacoes) {
        emprestimo.observacoesDevolucao = observacoes;
    }
    
    // Atualizar equipamento
    const equipamento = equipamentos.find(eq => eq.id == emprestimo.equipamentoId);
    if (equipamento) {
        equipamento.status = 'Disponível';
        equipamento.estado = estado;
        if (observacoes) {
            equipamento.observacoes = (equipamento.observacoes ? equipamento.observacoes + '\n' : '') + 
                `Devolução em ${formatarData(dataDevolucao)}: ${observacoes}`;
        }
    }
    
    // Salvar no localStorage
    salvarEmprestimos();
    salvarEquipamentos();
    
    // Fechar modal e atualizar a tabela
    modalDevolucao.classList.remove('active');
    carregarEmprestimos();
    carregarEquipamentos();
    atualizarDashboard();
    
    alert('Devolução registrada com sucesso!');
}

// ===== FUNÇÕES PARA MANUTENÇÕES =====
function abrirModalManutencao(manutencao = null) {
    const titulo = document.getElementById('modal-manutencao-titulo');
    const equipamentoSelect = document.getElementById('manutencao-equipamento');
    
    // Limpar e preencher o select de equipamentos
    equipamentoSelect.innerHTML = '<option value="">Selecione um equipamento...</option>';
    equipamentos.forEach(equipamento => {
        const option = document.createElement('option');
        option.value = equipamento.id;
        option.textContent = `${equipamento.codigo} - ${equipamento.nome}`;
        equipamentoSelect.appendChild(option);
    });
    
    if (manutencao) {
        titulo.textContent = 'Editar Manutenção';
        document.getElementById('manutencao-id').value = manutencao.id;
        document.getElementById('manutencao-equipamento').value = manutencao.equipamentoId;
        document.getElementById('manutencao-data').value = manutencao.data;
        document.getElementById('manutencao-tipo').value = manutencao.tipo;
        document.getElementById('manutencao-descricao').value = manutencao.descricao;
        document.getElementById('manutencao-tecnico').value = manutencao.tecnico;
        document.getElementById('manutencao-custo').value = manutencao.custo || '';
        document.getElementById('manutencao-observacoes').value = manutencao.observacoes || '';
    } else {
        titulo.textContent = 'Nova Manutenção';
        formManutencao.reset();
        document.getElementById('manutencao-id').value = '';
        // Definir data atual como padrão
        const hoje = new Date().toISOString().split('T')[0];
        document.getElementById('manutencao-data').value = hoje;
    }
    
    modalManutencao.classList.add('active');
}

function salvarManutencao() {
    const id = document.getElementById('manutencao-id').value;
    const equipamentoId = document.getElementById('manutencao-equipamento').value;
    const data = document.getElementById('manutencao-data').value;
    const tipo = document.getElementById('manutencao-tipo').value;
    const descricao = document.getElementById('manutencao-descricao').value;
    const tecnico = document.getElementById('manutencao-tecnico').value;
    const custo = document.getElementById('manutencao-custo').value;
    const observacoes = document.getElementById('manutencao-observacoes').value;
    
    if (!equipamentoId) {
        alert('Por favor, selecione um equipamento.');
        return;
    }
    
    const equipamento = equipamentos.find(eq => eq.id == equipamentoId);
    if (!equipamento) {
        alert('Equipamento não encontrado.');
        return;
    }
    
    if (id) {
        // Editar manutenção existente
        const index = manutencoes.findIndex(man => man.id == id);
        if (index !== -1) {
            manutencoes[index] = { 
                ...manutencoes[index],
                equipamentoId: parseInt(equipamentoId),
                data,
                tipo,
                descricao,
                tecnico,
                custo: custo ? parseFloat(custo) : null,
                observacoes
            };
        }
    } else {
        // Adicionar nova manutenção
        const novoId = manutencoes.length > 0 ? Math.max(...manutencoes.map(man => man.id)) + 1 : 1;
        manutencoes.push({ 
            id: novoId,
            equipamentoId: parseInt(equipamentoId),
            data,
            tipo,
            descricao,
            tecnico,
            custo: custo ? parseFloat(custo) : null,
            observacoes
        });
        
        // Atualizar status do equipamento para manutenção
        equipamento.status = 'Em manutenção';
        salvarEquipamentos();
    }
    
    // Salvar no localStorage
    salvarManutencoes();
    
    // Fechar modal e atualizar a tabela
    modalManutencao.classList.remove('active');
    carregarManutencoes();
    atualizarDashboard();
    
    alert('Manutenção registrada com sucesso!');
}

function finalizarManutencao(manutencaoId) {
    const manutencao = manutencoes.find(man => man.id == manutencaoId);
    if (!manutencao) return;
    
    const equipamento = equipamentos.find(eq => eq.id == manutencao.equipamentoId);
    if (equipamento) {
        equipamento.status = 'Disponível';
        salvarEquipamentos();
        
        carregarManutencoes();
        carregarEquipamentos();
        atualizarDashboard();
        
        alert('Manutenção finalizada e equipamento disponibilizado!');
    }
}

function carregarManutencoes() {
    const tabela = document.getElementById('tabela-manutencoes').querySelector('tbody');
    tabela.innerHTML = '';
    
    const filtroTipo = document.getElementById('filtro-tipo-manutencao').value;
    
    let manutencoesFiltradas = manutencoes;
    if (filtroTipo) {
        manutencoesFiltradas = manutencoes.filter(man => man.tipo === filtroTipo);
    }
    
    if (manutencoesFiltradas.length === 0) {
        tabela.innerHTML = '<tr><td colspan="7" style="text-align: center;">Nenhuma manutenção encontrada</td></tr>';
        return;
    }
    
    manutencoesFiltradas.forEach(manutencao => {
        const equipamento = equipamentos.find(eq => eq.id == manutencao.equipamentoId);
        if (!equipamento) return;
        
        const tr = document.createElement('tr');
        
        // Verificar se o equipamento ainda está em manutenção
        const emManutencao = equipamento.status === 'Em manutenção';
        
        tr.innerHTML = `
            <td>${equipamento.codigo} - ${equipamento.nome}</td>
            <td>${formatarData(manutencao.data)}</td>
            <td>${manutencao.tipo}</td>
            <td>${manutencao.descricao}</td>
            <td>${manutencao.tecnico}</td>
            <td>${manutencao.custo ? 'R$ ' + manutencao.custo.toFixed(2) : 'N/A'}</td>
            <td>
                ${emManutencao ? 
                    `<button class="btn btn-success btn-sm btn-finalizar-manutencao" data-id="${manutencao.id}">Finalizar</button>` : 
                    ''
                }
                <button class="btn btn-primary btn-sm btn-detalhes-manutencao" data-id="${manutencao.id}">Detalhes</button>
            </td>
        `;
        
        tabela.appendChild(tr);
    });
    
    // Adicionar eventos aos botões
    document.querySelectorAll('.btn-finalizar-manutencao').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            if (confirm('Tem certeza que deseja finalizar esta manutenção?')) {
                finalizarManutencao(id);
            }
        });
    });
    
    document.querySelectorAll('.btn-detalhes-manutencao').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const manutencao = manutencoes.find(man => man.id == id);
            if (manutencao) {
                const equipamento = equipamentos.find(eq => eq.id == manutencao.equipamentoId);
                alert(`Detalhes da manutenção:\nEquipamento: ${equipamento.nome}\nData: ${formatarData(manutencao.data)}\nTipo: ${manutencao.tipo}\nDescrição: ${manutencao.descricao}\nTécnico: ${manutencao.tecnico}${manutencao.custo ? '\nCusto: R$ ' + manutencao.custo.toFixed(2) : ''}${manutencao.observacoes ? '\nObservações: ' + manutencao.observacoes : ''}`);
            }
        });
    });
}

// ===== FUNÇÕES PARA RELATÓRIOS =====
function gerarRelatorio(tipo) {
    const relatorioGerado = document.getElementById('relatorio-gerado');
    const relatorioTitulo = document.getElementById('relatorio-titulo');
    const relatorioConteudo = document.getElementById('relatorio-conteudo');
    
    relatorioGerado.style.display = 'block';
    
    let html = '';
    
    switch(tipo) {
        case 'equipamentos':
            relatorioTitulo.textContent = 'Relatório de Equipamentos';
            html = gerarRelatorioEquipamentos();
            break;
        case 'emprestimos':
            relatorioTitulo.textContent = 'Relatório de Empréstimos';
            html = gerarRelatorioEmprestimos();
            break;
        case 'manutencoes':
            relatorioTitulo.textContent = 'Relatório de Manutenções';
            html = gerarRelatorioManutencoes();
            break;
        case 'status':
            relatorioTitulo.textContent = 'Relatório de Status';
            html = gerarRelatorioStatus();
            break;
    }
    
    relatorioConteudo.innerHTML = html;
    
    // Rolagem suave para o relatório
    relatorioGerado.scrollIntoView({ behavior: 'smooth' });
}

function gerarRelatorioEquipamentos() {
    let html = `
        <p><strong>Data de emissão:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
        <p><strong>Total de equipamentos:</strong> ${equipamentos.length}</p>
        <table class="relatorio-table">
            <thead>
                <tr>
                    <th>Código</th>
                    <th>Nome/Modelo</th>
                    <th>Categoria</th>
                    <th>Nº Série</th>
                    <th>Estado</th>
                    <th>Localização</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    equipamentos.forEach(equipamento => {
        html += `
            <tr>
                <td>${equipamento.codigo}</td>
                <td>${equipamento.nome}</td>
                <td>${equipamento.categoria}</td>
                <td>${equipamento.numeroSerie || 'N/A'}</td>
                <td>${equipamento.estado || 'N/A'}</td>
                <td>${equipamento.localizacao || 'N/A'}</td>
                <td>${equipamento.status}</td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    `;
    
    return html;
}

function gerarRelatorioEmprestimos() {
    const emprestimosAtivos = emprestimos.filter(emp => emp.status === 'Ativo');
    const emprestimosFinalizados = emprestimos.filter(emp => emp.status === 'Finalizado');
    
    let html = `
        <p><strong>Data de emissão:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
        <p><strong>Empréstimos ativos:</strong> ${emprestimosAtivos.length}</p>
        <p><strong>Empréstimos finalizados:</strong> ${emprestimosFinalizados.length}</p>
        <h3>Empréstimos Ativos</h3>
    `;
    
    if (emprestimosAtivos.length > 0) {
        html += `
            <table class="relatorio-table">
                <thead>
                    <tr>
                        <th>Equipamento</th>
                        <th>Responsável</th>
                        <th>Data de Retirada</th>
                        <th>Previsão de Devolução</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        emprestimosAtivos.forEach(emprestimo => {
            const equipamento = equipamentos.find(eq => eq.id == emprestimo.equipamentoId);
            if (!equipamento) return;
            
            // Verificar se está atrasado
            let statusText = 'Ativo';
            const hoje = new Date();
            const previsao = new Date(emprestimo.dataPrevisao);
            if (hoje > previsao) {
                statusText = 'Atrasado';
            }
            
            html += `
                <tr>
                    <td>${equipamento.codigo} - ${equipamento.nome}</td>
                    <td>${emprestimo.responsavel} (${emprestimo.departamento})</td>
                    <td>${formatarData(emprestimo.dataRetirada)}</td>
                    <td>${formatarData(emprestimo.dataPrevisao)}</td>
                    <td>${statusText}</td>
                </tr>
            `;
        });
        
        html += `
                </tbody>
            </table>
        `;
    } else {
        html += '<p>Não há empréstimos ativos.</p>';
    }
    
    html += '<h3>Empréstimos Finalizados</h3>';
    
    if (emprestimosFinalizados.length > 0) {
        html += `
            <table class="relatorio-table">
                <thead>
                    <tr>
                        <th>Equipamento</th>
                        <th>Responsável</th>
                        <th>Data de Retirada</th>
                        <th>Data de Devolução</th>
                        <th>Estado na Devolução</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        emprestimosFinalizados.forEach(emprestimo => {
            const equipamento = equipamentos.find(eq => eq.id == emprestimo.equipamentoId);
            if (!equipamento) return;
            
            html += `
                <tr>
                    <td>${equipamento.codigo} - ${equipamento.nome}</td>
                    <td>${emprestimo.responsavel} (${emprestimo.departamento})</td>
                    <td>${formatarData(emprestimo.dataRetirada)}</td>
                    <td>${formatarData(emprestimo.dataDevolucao)}</td>
                    <td>${emprestimo.estadoDevolucao || 'N/A'}</td>
                </tr>
            `;
        });
        
        html += `
                </tbody>
            </table>
        `;
    } else {
        html += '<p>Não há empréstimos finalizados.</p>';
    }
    
    return html;
}

function gerarRelatorioManutencoes() {
    // Filtrar manutenções dos últimos 30 dias
    const trintaDiasAtras = new Date();
    trintaDiasAtras.setDate(trintaDiasAtras.getDate() - 30);
    
    const manutencoesRecentes = manutencoes.filter(man => {
        const dataManutencao = new Date(man.data);
        return dataManutencao >= trintaDiasAtras;
    });
    
    let html = `
        <p><strong>Data de emissão:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
        <p><strong>Período:</strong> Últimos 30 dias</p>
        <p><strong>Total de manutenções:</strong> ${manutencoesRecentes.length}</p>
    `;
    
    if (manutencoesRecentes.length > 0) {
        // Calcular custo total
        const custoTotal = manutencoesRecentes.reduce((total, man) => total + (man.custo || 0), 0);
        
        html += `
            <p><strong>Custo total:</strong> R$ ${custoTotal.toFixed(2)}</p>
            <table class="relatorio-table">
                <thead>
                    <tr>
                        <th>Equipamento</th>
                        <th>Data</th>
                        <th>Tipo</th>
                        <th>Descrição</th>
                        <th>Técnico</th>
                        <th>Custo (MT)</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        manutencoesRecentes.forEach(manutencao => {
            const equipamento = equipamentos.find(eq => eq.id == manutencao.equipamentoId);
            if (!equipamento) return;
            
            html += `
                <tr>
                    <td>${equipamento.codigo} - ${equipamento.nome}</td>
                    <td>${formatarData(manutencao.data)}</td>
                    <td>${manutencao.tipo}</td>
                    <td>${manutencao.descricao}</td>
                    <td>${manutencao.tecnico}</td>
                    <td>${manutencao.custo ? manutencao.custo.toFixed(2) : 'N/A'}</td>
                </tr>
            `;
        });
        
        html += `
                </tbody>
            </table>
        `;
    } else {
        html += '<p>Não há manutenções registradas nos últimos 30 dias.</p>';
    }
    
    return html;
}

function gerarRelatorioStatus() {
    const statusCount = {
        'Disponível': equipamentos.filter(eq => eq.status === 'Disponível').length,
        'Em uso': equipamentos.filter(eq => eq.status === 'Em uso').length,
        'Em manutenção': equipamentos.filter(eq => eq.status === 'Em manutenção').length,
        'Descartado': equipamentos.filter(eq => eq.status === 'Descartado').length
    };
    
    let html = `
        <p><strong>Data de emissão:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
        <p><strong>Total de equipamentos:</strong> ${equipamentos.length}</p>
        <h3>Distribuição por Status</h3>
        <table class="relatorio-table">
            <thead>
                <tr>
                    <th>Status</th>
                    <th>Quantidade</th>
                    <th>Percentual</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    Object.keys(statusCount).forEach(status => {
        const percentual = ((statusCount[status] / equipamentos.length) * 100).toFixed(1);
        html += `
            <tr>
                <td>${status}</td>
                <td>${statusCount[status]}</td>
                <td>${percentual}%</td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
        <h3>Detalhes por Equipamento</h3>
        <table class="relatorio-table">
            <thead>
                <tr>
                    <th>Código</th>
                    <th>Nome/Modelo</th>
                    <th>Categoria</th>
                    <th>Status</th>
                    <th>Localização</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    equipamentos.forEach(equipamento => {
        html += `
            <tr>
                <td>${equipamento.codigo}</td>
                <td>${equipamento.nome}</td>
                <td>${equipamento.categoria}</td>
                <td>${equipamento.status}</td>
                <td>${equipamento.localizacao || 'N/A'}</td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    `;
    
    return html;
}

function imprimirRelatorio() {
    const relatorioConteudo = document.getElementById('relatorio-conteudo');
    const relatorioTitulo = document.getElementById('relatorio-titulo').textContent;
    
    const janelaImpressao = window.open('', '_blank');
    janelaImpressao.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${relatorioTitulo}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #2c3e50; }
                table { width: 100%; border-collapse: collapse; margin-top: 15px; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; }
                .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
                .logo { font-size: 20px; font-weight: bold; }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="logo">Gestão de Equipamentos TI</div>
                <div>${new Date().toLocaleDateString('pt-BR')}</div>
            </div>
            <h1>${relatorioTitulo}</h1>
            ${relatorioConteudo.innerHTML}
        </body>
        </html>
    `);
    janelaImpressao.document.close();
    janelaImpressao.focus();
    
    // Aguardar o carregamento do conteúdo antes de imprimir
    setTimeout(() => {
        janelaImpressao.print();
        // janelaImpressao.close(); // Comente esta linha se quiser que o usuário decida quando fechar
    }, 250);
}

// ===== FUNÇÕES AUXILIARES =====
function formatarData(dataString) {
    if (!dataString) return 'N/A';
    const data = new Date(dataString);
    return data.toLocaleDateString('pt-BR');
}

function atualizarDashboard() {
    // Atualizar totais
    document.getElementById('total-equipamentos').textContent = equipamentos.length;
    document.getElementById('equipamentos-disponiveis').textContent = 
        equipamentos.filter(eq => eq.status === 'Disponível').length;
    document.getElementById('emprestimos-ativos').textContent = 
        emprestimos.filter(emp => emp.status === 'Ativo').length;
    document.getElementById('equipamentos-manutencao').textContent = 
        equipamentos.filter(eq => eq.status === 'Em manutenção').length;
    
    // Atualizar tabela de equipamentos recentes
    const tabela = document.getElementById('recent-equipments').querySelector('tbody');
    tabela.innerHTML = '';
    
    const recentes = [...equipamentos].sort((a, b) => b.id - a.id).slice(0, 5);
    
    if (recentes.length === 0) {
        tabela.innerHTML = '<tr><td colspan="4" style="text-align: center;">Nenhum equipamento cadastrado</td></tr>';
        return;
    }
    
    recentes.forEach(equipamento => {
        const tr = document.createElement('tr');
        
        // Determinar a classe de status
        let statusClass = '';
        switch(equipamento.status) {
            case 'Disponível': statusClass = 'status-disponivel'; break;
            case 'Em uso': statusClass = 'status-emuso'; break;
            case 'Em manutenção': statusClass = 'status-manutencao'; break;
            case 'Descartado': statusClass = 'status-descartado'; break;
        }
        
        tr.innerHTML = `
            <td>${equipamento.codigo}</td>
            <td>${equipamento.nome}</td>
            <td>${equipamento.categoria}</td>
            <td><span class="status-badge ${statusClass}">${equipamento.status}</span></td>
        `;
        
        tabela.appendChild(tr);
    });
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    // Configurar data atual para campos de data
    const hoje = new Date().toISOString().split('T')[0];
    document.getElementById('emprestimo-data-retirada').value = hoje;
    document.getElementById('manutencao-data').value = hoje;
    document.getElementById('devolucao-data-devolucao').value = hoje;
    
    // Definir previsão de devolução padrão (7 dias)
    const previsao = new Date();
    previsao.setDate(previsao.getDate() + 7);
    document.getElementById('emprestimo-data-previsao').value = previsao.toISOString().split('T')[0];
    
    // Carregar dados iniciais
    carregarEquipamentos();
    carregarEmprestimos();
    carregarManutencoes();
    atualizarDashboard();
    
    // Busca de equipamentos
    document.getElementById('busca-equipamento').addEventListener('input', () => {
        carregarEquipamentos();
    });
    
    // Filtros de equipamentos
    document.getElementById('filtro-categoria').addEventListener('change', () => {
        carregarEquipamentos();
    });
    
    document.getElementById('filtro-status').addEventListener('change', () => {
        carregarEquipamentos();
    });
    
    // Filtros de empréstimos
    document.getElementById('filtro-status-emprestimo').addEventListener('change', () => {
        carregarEmprestimos();
    });
    
    // Filtros de manutenções
    document.getElementById('filtro-tipo-manutencao').addEventListener('change', () => {
        carregarManutencoes();
    });
});