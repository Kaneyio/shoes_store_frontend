import { shoesTypeController, type ShoeTypeForm, type ShoeTypeProps, type TypeAttributesProps } from "../../controllers/ShoeType/shoeTypeController";
import { axiosError } from "../../utils/axiosError";

export async function  callGetShoesTypes() {
  try {
    const response = await shoesTypeController.getShoeTypes();
    return response as ShoeTypeProps[];
  } catch (err: unknown) {
    return axiosError("Erro ao buscar tipos de calçados", err);
  }
}

export async function callCreateShoeType(shoeTypeData: ShoeTypeForm) {
  try {
    const response = await shoesTypeController.insertShoeType(shoeTypeData);
    return response as ShoeTypeProps;
  } catch (err: unknown) {
    return axiosError("Erro ao cadastrar tipo de calçado", err);
  }
}

export async function callUpdateShoeType(shoeTypeData: ShoeTypeForm) {
  try {
    const response = await shoesTypeController.updateShoeType(shoeTypeData);
    return response as ShoeTypeProps;
  } catch (err: unknown) {
    return axiosError("Erro ao atualizar tipo de calçado", err);
  }
}

export async function callDeleteShoeType(id: number) {
  try {
    const response = await shoesTypeController.deleteShoeType(id);
    return response as ShoeTypeProps;
  } catch (err: unknown) {
    return axiosError("Erro ao deletar tipo de calçado", err);
  }
}

export async function  callUpsertShoeTypeAttributes(shoeTypeId: number, typeAttributesData: TypeAttributesProps[]) {
  try {
    const response = await shoesTypeController.upsertShoeTypeAttributes(shoeTypeId, typeAttributesData);
    return response as TypeAttributesProps[];
  } catch (err: unknown) {
    return axiosError("Erro ao atualizar atributos do tipo de calçado", err);
  }
}

