// Como o aplicativo não envia mais o ID ao cadastrar um produto, essa validação causaria um erro. A remoção dela permite que o payload seja aceito sem o campo id.

export const isPositiveInt = (value) => Number.isInteger(value) && value > 0;

export const normalizeSku = (sku) =>
  String(sku || "")
    .trim()
    .toUpperCase();

export const validateNewProductPayload = (body) => {
  const errors = [];

  //Alteração: Removida a validação do ID, pois agora é gerado automaticamente.

  if (!body.name || String(body.name).trim().length === 0)
    errors.push("name é obrigatório.");
  if (body.price === undefined || isNaN(Number(body.price)))
    errors.push("price é obrigatório e deve ser numérico.");
  if (!body.sku || String(body.sku).trim().length === 0)
    errors.push("sku é obrigatório.");

  return errors;
};

export const validateUpdateProductPayload = (body) => {
  const errors = [];
  if (body.name !== undefined && String(body.name).trim().length === 0)
    errors.push("name não pode ser vazio.");
  if (body.price !== undefined && isNaN(Number(body.price)))
    errors.push("price deve ser numérico.");
  if (body.sku !== undefined && String(body.sku).trim().length === 0)
    errors.push("sku não pode ser vazio.");
  return errors;
};
