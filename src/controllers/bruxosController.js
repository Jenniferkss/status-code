import dados from "../models/dados.js";
const { bruxos } = dados;

const getAllBruxos = (req, res) => {
  const resultado = bruxos;
  res.status(200).json({
    total: resultado.lenght,
    bruxos: resultado,
    message: "Lista de bruxos convocada com sucesso!",
  });
};

const getBruxosById = (req, res) => {
  let id = parseInt(req.params.id);

  const bruxo = bruxos.find((b) => b.id === id);
  if (bruxo) {
    res.status(200).json({
      sucess: true,
      message: "Lista de bruxos convocada com sucesso!",
    });
  } else {
    res.status(404).json({
      sucess: false,
      message: "Nenhum bruxo foi encontrado no Beco Diagonal!",
    });
  }

  res.status(404).json({
    sucess: false,
    message: "Nenhum bruxo foi encontrado no Beco Diagonal!",
  });
};

const createBruxo = (req, res) => {
  const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } =
    req.body;

  if (!nome || !casa) {
    return res.status(400).json({
      sucess: false,
      message: "Feitiço mal executado! Verifique os ingredientes.",
    });
  }
  const novoBruxo = {
    id: bruxos.length + 1,
    nome: nome,
    casa: casa,
    anoNascimento: anoNascimento,
    especialidade: especialidade,
    nivelMagia: nivelMagia,
    ativo: ativo,
  };
  const bruxoExiste = bruxos.find((b) => b.nome === novoBruxo.nome);
  if (bruxoExiste) {
    res.status(409).json({
      sucess: false,
      message: "Já existe um bruxo com esse nome!",
    });
  } else bruxos.push(novoBruxo);
  res.status(201).json({
    sucess: true,
    message: "Novo bruxo matriculado em Hogwarts!",
    bruxo: novoBruxo,
  });
};

const updateBruxos = (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } =
    req.body;

  const idParaEditar = id;

  if (isNaN(idParaEditar)) {
    return res.status(404).json({
      sucess: false,
      message: "Não é possível reparar o que não existe!",
    });
  }
  const bruxoExiste = bruxos.find((b) => b.id === id);
  if (!bruxoExiste) {
    return res.status(404).json({
      sucess: false,
      message: "Não é possível reparar o que não existe!",
    });
  }
  const bruxosAtualizados = bruxos.map((bruxo) =>
    bruxo.id === idParaEditar
      ? {
          ...bruxo,
          ...(nome && { nome }),
          ...(casa && { casa }),
          ...(anoNascimento && { anoNascimento: parseInt(anoNascimento) }),
          ...(especialidade && { especialidade }),
          ...(nivelMagia && { nivelMagia }),
          ...(ativo && { ativo }),
        }
      : bruxo
  );

  bruxos.splice(0, bruxos.length, ...bruxosAtualizados);
  const bruxoNovo = bruxos.find((bruxo) => bruxo.id === idParaEditar);
  res.status(200).json({
    sucess: true,
    message: "Bruxo atualizado com sucesso!",
    bruxo: bruxoNovo,
  });
};

const deleteBruxo = (req, res) => {
  const { id } = req.params;

  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "ID deve ser um número válido!",
    });
  }

  const idParaApagar = parseInt(id);

  const bruxoParaRemover = bruxos.find((b) => b.id === idParaApagar);
  if (!bruxoParaRemover) {
    return res.status(404).json({
      success: false,
      message: `Bruxo com ID ${id} não encontrado para remoção!`,
    });
  }

  const bruxosFiltrados = bruxos.filter((bruxo) => bruxo.id !== idParaApagar);

 
  bruxos.splice(0, bruxos.length, ...bruxosFiltrados);

  res.status(200).json({
    success: true,
    message: "Bruxo expulso de Hogwarts com sucesso!",
    bruxoRemovido: bruxoParaRemover,
  });
};

export { getAllBruxos, getBruxosById, createBruxo, updateBruxos, deleteBruxo };
