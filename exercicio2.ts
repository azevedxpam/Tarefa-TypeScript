type StatusRequisicao = "sucesso" | "erro" | "carregando";

function mostrarMensagemStatus(status: StatusRequisicao): string {
  if (status === "carregando") return "Aguarde... carregando dados.";
  if (status === "sucesso") return "Requisição concluída com sucesso.";
  return "Ocorreu um erro na requisição.";
}

console.log(mostrarMensagemStatus("carregando"));
