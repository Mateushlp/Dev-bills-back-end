

export const z.string().refine(isValidObjectId, { message: "ID de categoria inválido" }),