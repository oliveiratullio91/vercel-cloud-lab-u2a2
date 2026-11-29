import { randomUUID } from 'node:crypto';

// A Vercel cria /api/info a partir deste arquivo, usando o runtime Node.js.
// Nenhum banco de dados ou pacote externo é necessário.
export default {
  async fetch(request) {
    const headers = {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    };

    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response(JSON.stringify({ erro: 'Método não permitido. Use GET.' }), {
        status: 405,
        headers: { ...headers, Allow: 'GET, HEAD' },
      });
    }

    const agora = new Date().toISOString();
    const idConsulta = randomUUID();
    const dados = {
      aplicacao: 'Cloud Lab',
      grupo: ['Tassiana Oliveira', 'Tullio Oliveira'],
      versao: '1.0.0',
      instanteServidorUtc: agora,
      regiaoExecucao: process.env.VERCEL_REGION || null,
      ambiente: process.env.VERCEL_ENV || 'local',
      plataforma: process.env.VERCEL === '1' ? 'Vercel' : 'Execução local/fora da Vercel',
      mensagem: process.env.DEMO_MENSAGEM || 'DEMO_MENSAGEM ainda não configurada.',
      idConsulta,
    };

    // Registro que pode ser encontrado em Logs no painel da Vercel.
    // A mensagem configurável e outras variáveis de ambiente não entram no log.
    console.info(JSON.stringify({ evento: 'consulta_info', idConsulta, instanteServidorUtc: agora }));

    return new Response(request.method === 'HEAD' ? null : JSON.stringify(dados, null, 2), {
      status: 200,
      headers,
    });
  },
};
