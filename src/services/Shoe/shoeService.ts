import { shoesController, type ShoeForm, type ShoeProps } from "../../controllers/Shoe/shoeController";
import { axiosError } from "../../utils/axiosError";

export async function callGetShoes() {
  try {
    const response = await shoesController.getShoes();
    return response as ShoeProps[];
  } catch (err: unknown) {
    return axiosError("Erro ao buscar calçados", err);
  }
}

export async function callInsertShoes(shoeData: ShoeForm) {
  try {
    const response = await shoesController.insertShoe(shoeData);
    return response as ShoeProps;
  } catch (err: unknown) {
    return axiosError("Erro ao cadastrar calçado", err);
  }
}

export async function callUpdateShoes(shoeData: ShoeForm) {
  try {
    const response = await shoesController.updateShoe(shoeData);
    return response as ShoeProps;
  } catch (err: unknown) {
    return axiosError("Erro ao atualizar calçado", err);
  }
}

export async function callDeleteShoe(id: number) {
  try {
    const response = await shoesController.deleteShoe(id);
    return response as ShoeProps;
  } catch (err: unknown) {
    return axiosError("Erro ao deletar calçado", err);
  }
}