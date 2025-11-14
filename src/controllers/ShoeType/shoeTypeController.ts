import { api } from "../../api/axios";

export interface TypeAttributesProps {
  id?: number;
  name: string;
  description: string;
}

export interface ShoeTypeProps {
  id?: number;
  name: string;
  attributes: TypeAttributesProps[];
}

export interface ShoeTypeForm {
  id?: number;
  name: string;
  attributes_ids: number[];
}

class ShoeTypeController {
  async getShoeTypes() {
    const reponse = await api.get("/shoe-types/");
    return reponse.data;
  }

  async insertShoeType(shoeTypeData: ShoeTypeForm) {
    const reponse = await api.post("/shoe-types/", shoeTypeData);
    return reponse.data;
  }

  async updateShoeType(shoeTypeData: ShoeTypeForm) {
    const reponse = await api.put(`/shoe-types/${shoeTypeData.id}/`, shoeTypeData);
    return reponse.data;
  }

  async deleteShoeType(id: number) {
    const reponse = await api.delete(`/shoe-types/${id}/`);
    return reponse.data;
  }

  async upsertShoeTypeAttributes(shoeTypeId: number, typeAttributesData: TypeAttributesProps[]) {
    const reponse = await api.put(`/shoe-types/${shoeTypeId}/attributes/bulk-upsert/`, typeAttributesData);
    return reponse.data;
  }
}

export const shoesTypeController = new ShoeTypeController();