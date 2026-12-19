const STORAGE_KEY = 'rolezin_mvp_db_v1';
const USER_KEY = 'rolezin_usuario_logado';

const dadosIniciais = {
  usuarios: [
    { id: 1, nome: 'Coletivo Voz da Rua', email: 'voz@rolezin.com', senha: '12345678', cidade: 'Curitiba', tipo_perfil: 'organizador' },
    { id: 2, nome: 'Mateus Miranda', email: 'mateus@email.com', senha: '12345678', cidade: 'Curitiba', tipo_perfil: 'participante' }
  ],
  eventos: [
    {
      id: 1,
      titulo: 'Sarau da Praça Central',
      descricao: 'Noite de poesia falada e música ao vivo com artistas da cidade. Microfone aberto!',
      categoria: 'Sarau',
      data_evento: '2026-12-20',
      horario: '19:00',
      local: 'Praça Central, Rua XV, 100',
      bairro: 'Centro',
      valor_entrada: 0,
      organizador: 'Coletivo Voz da Rua',
      status: 'ativo'
    },
    {
      id: 2,
      titulo: 'Lançamento de Livro',
      descricao: 'Encontro com autores independentes e sessão de autógrafos.',
      categoria: 'Lançamento de Livro',
      data_evento: '2026-12-22',
      horario: '18:30',
      local: 'Biblioteca Municipal, Av. Batel, 500',
      bairro: 'Batel',
      valor_entrada: 0,
      organizador: 'Coletivo Voz da Rua',
      status: 'ativo'
    },
    {
      id: 3,
      titulo: 'Peça Raízes - Teatro',
      descricao: 'Espetáculo cultural sobre a história dos bairros da cidade.',
      categoria: 'Teatro',
      data_evento: '2026-12-28',
      horario: '20:00',
      local: 'Teatro Vila Nova, Rua Mateus Leme, 320',
      bairro: 'São Francisco',
      valor_entrada: 25,
      organizador: 'Coletivo Voz da Rua',
      status: 'ativo'
    }
  ],
  topicos: [
    {
      id: 1,
      titulo: 'Dicas de eventos gratuitos neste fim de semana?',
      conteudo: 'Cheguei em Curitiba agora e quero conhecer lugares novos!',
      autor: 'Mateus Miranda',
      data: '18/12/2026'
    }
  ],
  favoritos: [],
  mensagens: []
};

let db = JSON.parse(localStorage.getItem(STORAGE_KEY)) || dadosIniciais;
let usuarioLogado = JSON.parse(localStorage.getItem(USER_KEY)) || null;
let tentativasLogin = Number(sessionStorage.getItem('tentativasLogin')) || 0;

function salvarDB() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function mostrarFeedback(msg, erro = false) {
  const el = document.getElementById('feedback');
  if (!el) return;
  el.textContent = msg;
  el.className = erro ? 'feedback erro' : 'feedback';
  setTimeout(() => el.classList.add('hidden'), 4500);
}

function atualizarTopoAuth() {
  const box = document.getElementById('authActions');
  if (!box) return;
  if (usuarioLogado) {
    box.innerHTML = `
      <span>${usuarioLogado.nome} (${usuarioLogado.tipo_perfil})</span>
      <button class="btn btn-light" onclick="sair()">SAIR</button>
    `;
  } else {
    box.innerHTML = `
      <a class="btn btn-light" href="login.html" style="text-decoration:none; display:inline-flex; align-items:center;">ENTRAR</a>
      <a class="btn btn-primary" href="cadastro.html" style="text-decoration:none; display:inline-flex; align-items:center;">CRIAR CONTA</a>
    `;
  }
}

function formatarPreco(valor) {
  return Number(valor) === 0 ? 'GRATUITO' : `R$ ${Number(valor).toFixed(2).replace('.', ',')}`;
}

function renderizarEventos() {
  const listaEl = document.getElementById('listaEventos');
  if (!listaEl) return;

  const termo = (document.getElementById('buscaTermo')?.value || '').trim().toLowerCase();
  const cat = document.getElementById('filtroCategoria')?.value || '';
  const bairro = (document.getElementById('filtroBairro')?.value || '').trim().toLowerCase();
  const gratis = document.getElementById('filtroGratis')?.checked || false;

  const filtrados = db.eventos
    .filter(e => e.status === 'ativo')
    .filter(e => !termo || e.titulo.toLowerCase().includes(termo))
    .filter(e => !cat || e.categoria === cat)
    .filter(e => !bairro || e.bairro.toLowerCase().includes(bairro))
    .filter(e => !gratis || Number(e.valor_entrada) === 0)
    .sort((a, b) => a.data_evento.localeCompare(b.data_evento));

  const destaqueEl = document.getElementById('eventoDestaque');
  const d = filtrados[0] || db.eventos[0];
  if (destaqueEl && d) {
    destaqueEl.innerHTML = `
      <div>
        <span class="card-tag">DESTAQUE · ${d.categoria.toUpperCase()}</span>
        <h2 style="margin: 12px 0;">${d.titulo}</h2>
        <p>${d.descricao}</p>
      </div>
      <div>
        <p><strong>${d.data_evento} · ${d.horario} · ${d.bairro}</strong></p>
        <a class="btn btn-primary" style="margin-top:12px; display:inline-flex; align-items:center; text-decoration:none;" href="detalhe.html?id=${d.id}">VER DETALHES</a>
      </div>
    `;
  }

  if (filtrados.length === 0) {
    listaEl.innerHTML = '<p>Nenhum evento encontrado para os filtros informados.</p>';
    return;
  }

  listaEl.innerHTML = filtrados.map(ev => `
    <article class="card">
      <div>
        <span class="card-tag">${ev.categoria.toUpperCase()}</span>
        <h3 style="margin: 10px 0 6px;">${ev.titulo}</h3>
        <p>${ev.data_evento} · ${ev.horario}</p>
        <p>${ev.bairro} · <strong>${formatarPreco(ev.valor_entrada)}</strong></p>
      </div>
      <a class="btn btn-primary" style="text-align:center; text-decoration:none; display:inline-flex; justify-content:center; align-items:center;" href="detalhe.html?id=${ev.id}">VER EVENTO</a>
    </article>
  `).join('');
}

function limparFiltros() {
  document.getElementById('buscaTermo').value = '';
  document.getElementById('filtroCategoria').value = '';
  document.getElementById('filtroBairro').value = '';
  document.getElementById('filtroGratis').checked = false;
  renderizarEventos();
}

function carregarDetalhe() {
  const container = document.getElementById('detalheConteudo');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const ev = db.eventos.find(e => e.id === id);

  if (!ev) {
    container.innerHTML = '<p>Evento não encontrado.</p>';
    return;
  }

  const fav = db.favoritos.includes(id);
  container.innerHTML = `
    <div class="panel">
      <span class="card-tag">${ev.categoria.toUpperCase()}</span>
      <h2 style="margin: 12px 0;">${ev.titulo}</h2>
      <p class="mb-12"><strong>Data:</strong> ${ev.data_evento} às ${ev.horario}</p>
      <p class="mb-12"><strong>Local:</strong> ${ev.local} — ${ev.bairro}</p>
      <p class="mb-12"><strong>Entrada:</strong> ${formatarPreco(ev.valor_entrada)}</p>
      <p class="mb-12"><strong>Organizador:</strong> ${ev.organizador}</p>
      <p>${ev.descricao}</p>
    </div>
    <div class="panel">
      <button class="btn ${fav ? 'btn-primary' : 'btn-light'} w-100 mb-16" onclick="alternarFavorito(${ev.id})">
        ${fav ? '★ SALVO NOS FAVORITOS' : '☆ FAVORITAR EVENTO'}
      </button>
      <h3 class="mb-12">TIRE SUA DÚVIDA</h3>
      <form onsubmit="enviarMensagem(event, ${ev.id})">
        <div class="field mb-12">
          <textarea id="msgTexto" rows="3" placeholder="Escreva sua mensagem ao organizador..." required></textarea>
        </div>
        <button type="submit" class="btn btn-primary w-100">ENVIAR MENSAGEM</button>
      </form>
    </div>
  `;
}

function alternarFavorito(id) {
  if (db.favoritos.includes(id)) {
    db.favoritos = db.favoritos.filter(f => f !== id);
    mostrarFeedback('Evento removido dos favoritos.');
  } else {
    db.favoritos.push(id);
    mostrarFeedback('Evento salvo nos favoritos!');
  }
  salvarDB();
  carregarDetalhe();
}

function enviarMensagem(e, idEvento) {
  e.preventDefault();
  if (!usuarioLogado) {
    mostrarFeedback('É necessário estar logado para enviar mensagens.', true);
    return;
  }
  const texto = document.getElementById('msgTexto').value.trim();
  if (!texto) return;
  db.mensagens.push({ idEvento, remetente: usuarioLogado.nome, texto, data: new Date().toLocaleString('pt-BR') });
  salvarDB();
  document.getElementById('msgTexto').value = '';
  mostrarFeedback('Mensagem enviada ao organizador!');
}

function cadastrarUsuario(e) {
  e.preventDefault();
  const nome = document.getElementById('cadNome').value.trim();
  const email = document.getElementById('cadEmail').value.trim().toLowerCase();
  const senha = document.getElementById('cadSenha').value;
  const cidade = document.getElementById('cadCidade').value.trim();
  const tipo_perfil = document.getElementById('cadPerfil').value;

  if (!nome || !email || !senha || !cidade) {
    mostrarFeedback('Preencha todos os campos obrigatórios.', true);
    return;
  }
  if (senha.length < 8) {
    mostrarFeedback('A senha deve ter no mínimo 8 caracteres.', true);
    return;
  }
  if (db.usuarios.some(u => u.email === email)) {
    mostrarFeedback('E-mail já cadastrado no sistema.', true);
    return;
  }

  db.usuarios.push({ id: Date.now(), nome, email, senha, cidade, tipo_perfil });
  salvarDB();
  e.target.reset();
  alert('Cadastro realizado com sucesso! Você será redirecionado para o login.');
  window.location.href = 'login.html';
}

function fazerLogin(e) {
  e.preventDefault();
  if (tentativasLogin >= 5) {
    mostrarFeedback('Número máximo de tentativas excedido. Tente novamente mais tarde.', true);
    return;
  }
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const senha = document.getElementById('loginSenha').value;
  const user = db.usuarios.find(u => u.email === email && u.senha === senha);

  if (!user) {
    tentativasLogin++;
    sessionStorage.setItem('tentativasLogin', tentativasLogin);
    mostrarFeedback('E-mail ou senha incorretos.', true);
    return;
  }

  tentativasLogin = 0;
  sessionStorage.removeItem('tentativasLogin');
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  window.location.href = 'index.html';
}

function sair() {
  localStorage.removeItem(USER_KEY);
  window.location.href = 'index.html';
}

function cadastrarEvento(e) {
  e.preventDefault();
  if (!usuarioLogado || usuarioLogado.tipo_perfil !== 'organizador') {
    mostrarFeedback('Apenas organizadores logados podem cadastrar eventos.', true);
    return;
  }

  const titulo = document.getElementById('evTitulo').value.trim();
  const categoria = document.getElementById('evCategoria').value;
  const data_evento = document.getElementById('evData').value;
  const horario = document.getElementById('evHorario').value;
  const local = document.getElementById('evLocal').value.trim();
  const bairro = document.getElementById('evBairro').value.trim();
  const valor_entrada = parseFloat(document.getElementById('evValor').value || 0);
  const descricao = document.getElementById('evDescricao').value.trim();

  const hoje = new Date().toISOString().split('T')[0];
  if (data_evento < hoje) {
    mostrarFeedback('A data do evento não pode estar no passado.', true);
    return;
  }
  if (valor_entrada < 0) {
    mostrarFeedback('Valor inválido. Use 0 para eventos gratuitos.', true);
    return;
  }

  db.eventos.push({
    id: Date.now(),
    titulo,
    descricao,
    categoria,
    data_evento,
    horario,
    local,
    bairro,
    valor_entrada,
    organizador: usuarioLogado.nome,
    status: 'ativo'
  });

  salvarDB();
  e.target.reset();
  alert('Evento cadastrado com sucesso!');
  window.location.href = 'index.html';
}

function renderizarTopicos() {
  const el = document.getElementById('listaTopicos');
  if (!el) return;
  el.innerHTML = db.topicos.map(t => `
    <div class="panel">
      <h3>${t.titulo}</h3>
      <p style="margin: 8px 0;">${t.conteudo}</p>
      <small style="color: var(--highlight);">${t.autor} · ${t.data}</small>
    </div>
  `).join('');
}

function criarTopico(e) {
  e.preventDefault();
  if (!usuarioLogado) {
    mostrarFeedback('Faça login para criar um tópico no fórum.', true);
    return;
  }
  const titulo = document.getElementById('topicoTitulo').value.trim();
  const conteudo = document.getElementById('topicoConteudo').value.trim();
  db.topicos.unshift({
    id: Date.now(),
    titulo,
    conteudo,
    autor: usuarioLogado.nome,
    data: new Date().toLocaleDateString('pt-BR')
  });
  salvarDB();
  e.target.reset();
  mostrarFeedback('Tópico publicado no fórum!');
  renderizarTopicos();
}

// Inicialização automática dependendo da página aberta
document.addEventListener('DOMContentLoaded', () => {
  atualizarTopoAuth();
  renderizarEventos();
  carregarDetalhe();
  renderizarTopicos();
});