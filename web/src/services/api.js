const BASE_URL = "http://localhost:8080/api";

async function request(path, options = {}) {
    const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
    },
    ...options,
    });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.erro || data.mensagem || `Erro HTTP ${response.status}`,
    );
  }

  return data;
}

export function resolverUrlMidia(videoUrl) {
  if (!videoUrl) return "";
  return videoUrl.replace(/^http:\/\/[^/]+/, "http://localhost:8080");
}

export const api = {
  cadastrarUsuario: (dados) =>
    request("/usuarios", {
      method: "POST",
      body: JSON.stringify(dados),
    }),

  login: (telefone, senha) =>
    request("/usuarios/login", {
      method: "POST",
      body: JSON.stringify({ telefone, senha }),
    }),

  buscarUsuario: (id) => request(`/usuarios/${id}`),

  salvarAnamnese: (usuarioId, anamnese) =>
    request(`/usuarios/${usuarioId}/anamnese`, {
      method: "PUT",
      body: JSON.stringify(anamnese),
    }),

  gerarTreinoIA: (usuarioId) =>
    request(`/treinos/gerar/${usuarioId}`, {
      method: "POST",
    }),

  buscarTreinoHoje: (usuarioId) => request(`/treinos/hoje/${usuarioId}`),

  listarHistoricoTreinos: (usuarioId) =>
    request(`/treinos/usuario/${usuarioId}`),

  concluirTreino: (treinoId) =>
    request(`/treinos/${treinoId}/concluir`, {
      method: "PATCH",
    }),
};
