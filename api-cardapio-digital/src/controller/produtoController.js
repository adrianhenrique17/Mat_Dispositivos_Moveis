import * as dataService from "../services/DataService.js";
import Product from "../models/produtoModel.js";
import {
  validateNewProductPayload,
  normalizeSku,
} from "../utils/validators.js";

//Para cumprir a exigência de ID auto-incremento. O código agora lê todos os produtos, encontra o maior ID que existe e soma 1 para criar o ID do novo produto. Isso garante que cada novo produto tenha um ID único e sequencial, e remove a necessidade do aplicativo se preocupar com isso.

/** GET /products */
export const getAllProducts = async (req, res) => {
  let products = await dataService.readAll();

  // Filtro por nome
  const { name } = req.query;
  if (name) {
    products = products.filter((p) =>
      p.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  return res.json({ success: true, data: products });
};

/** GET /products/:id */
export const getProductById = async (req, res) => {
  const products = await dataService.readAll();
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res
      .status(404)
      .json({ success: false, message: "Produto não encontrado." });
  }
  return res.json({ success: true, data: product });
};

/** POST /products */
export const createProduct = async (req, res) => {
  const errors = validateNewProductPayload(req.body);
  if (errors.length) {
    return res
      .status(400)
      .json({ success: false, message: "Payload inválido.", errors });
  }

  const products = await dataService.readAll();
  const skuNorm = normalizeSku(req.body.sku);

  // SKU único
  if (products.some((p) => normalizeSku(p.sku) === skuNorm)) {
    return res
      .status(409)
      .json({ success: false, message: "Já existe produto com este SKU." });
  }

  // ID auto-incremental
  const newId = products.reduce((maxId, p) => Math.max(p.id, maxId), 0) + 1;

  const newProduct = new Product({
    id: newId,
    name: req.body.name,
    price: req.body.price,
    sku: skuNorm,
    description: req.body.description || "",
  });

  products.push(newProduct);
  await dataService.writeAll(products);

  return res.status(201).json({
    success: true,
    message: "Produto criado com sucesso.",
    data: newProduct,
  });
};

/** PUT /products/:id */
export const updateProduct = async (req, res) => {
  const products = await dataService.readAll();
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res
      .status(404)
      .json({ success: false, message: "Produto não encontrado." });
  }

  const updated = { ...products[index], ...req.body };

  // Normaliza SKU se alterado
  if (req.body.sku) {
    updated.sku = normalizeSku(req.body.sku);

    // Checa se já existe outro produto com esse SKU
    if (
      products.some((p) => p.id !== id && normalizeSku(p.sku) === updated.sku)
    ) {
      return res
        .status(409)
        .json({ success: false, message: "Já existe produto com este SKU." });
    }
  }

  products[index] = new Product(updated);
  await dataService.writeAll(products);

  return res.json({
    success: true,
    message: "Produto atualizado com sucesso.",
    data: products[index],
  });
};

/** DELETE /products/:id */
export const deleteProduct = async (req, res) => {
  const products = await dataService.readAll();
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res
      .status(404)
      .json({ success: false, message: "Produto não encontrado." });
  }

  const deleted = products.splice(index, 1)[0];
  await dataService.writeAll(products);

  return res.json({
    success: true,
    message: "Produto removido com sucesso.",
    data: deleted,
  });
};
