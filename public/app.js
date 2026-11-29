const byId = (id) => document.getElementById(id);
const button = byId('consultar');
const status = byId('status');
const queryIdRow = byId('query-id-row');
const queryId = byId('query-id');
const copyStatus = byId('copy-status');

function resetResults() {
  for (const id of ['region', 'environment', 'latency', 'time']) byId(id).textContent = '—';
  byId('region-note').textContent = 'Informada pelo servidor';
  byId('date').textContent = 'Exibição em UTC';
  byId('message').textContent = 'Nenhuma resposta válida nesta consulta.';
  byId('platform').textContent = 'Execução não verificada';
  byId('platform').className = 'platform';
  byId('version').textContent = '';
}

byId('copy-id').addEventListener('click', async () => {
  const id = queryId.textContent;
  try {
    await navigator.clipboard.writeText(id);
    if (queryId.textContent === id) copyStatus.textContent = 'ID copiado.';
  } catch {
    if (queryId.textContent !== id) return;
    copyStatus.textContent = 'Copie o ID manualmente.';
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(queryId);
    selection.removeAllRanges();
    selection.addRange(range);
  }
});

button.addEventListener('click', async () => {
  button.disabled = true;
  button.firstChild.textContent = 'Consultando… ';
  status.className = 'status';
  status.textContent = 'Enviando uma requisição para /api/info…';
  queryIdRow.hidden = true;
  queryId.textContent = '';
  copyStatus.textContent = '';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  const start = performance.now();

  try {
    const response = await fetch('/api/info', { cache: 'no-store', signal: controller.signal });
    if (!response.ok) throw new Error(`A API respondeu HTTP ${response.status}.`);
    const data = await response.json();
    const elapsed = Math.round(performance.now() - start);
    if (!data.instanteServidorUtc || typeof data.idConsulta !== 'string' || !data.idConsulta || !data.ambiente) {
      throw new Error('O servidor não retornou os campos esperados.');
    }
    const serverTime = new Date(data.instanteServidorUtc);
    if (Number.isNaN(serverTime.getTime())) throw new Error('O horário retornado pela API é inválido.');

    byId('region').textContent = data.regiaoExecucao || 'Não informada';
    byId('region-note').textContent = data.regiaoExecucao === 'gru1' ? 'São Paulo, Brasil' : data.regiaoExecucao ? 'Código real de VERCEL_REGION' : 'Esperado na execução local';
    byId('environment').textContent = data.ambiente;
    byId('latency').textContent = `${elapsed} ms`;
    byId('time').textContent = serverTime.toISOString().slice(11, 19);
    byId('date').textContent = `${serverTime.toLocaleDateString('pt-BR', { timeZone: 'UTC' })} · UTC`;
    byId('message').textContent = data.mensagem;
    byId('version').textContent = `v${data.versao}`;
    byId('json').textContent = JSON.stringify(data, null, 2);

    const cloud = data.plataforma === 'Vercel';
    byId('platform').textContent = cloud ? 'Resposta da Vercel' : 'Execução local / externa';
    byId('platform').className = `platform ${cloud ? 'cloud' : 'local'}`;
    status.className = 'status success';
    status.textContent = `HTTP ${response.status} · Consulta concluída · ID ${data.idConsulta.slice(0, 8)}`;
    queryId.textContent = data.idConsulta;
    queryIdRow.hidden = false;
  } catch (error) {
    resetResults();
    const reason = error.name === 'AbortError' ? 'A consulta ultrapassou 15 segundos.' : error.message;
    status.className = 'status error';
    status.textContent = `${reason} Confirme a conexão e a disponibilidade da função.`;
    byId('json').textContent = 'API indisponível. Abra o projeto com npm start ou publique a pasta completa na Vercel. Abrir apenas o HTML não executa a função.';
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
    button.firstChild.textContent = 'Consultar a API ';
  }
});
