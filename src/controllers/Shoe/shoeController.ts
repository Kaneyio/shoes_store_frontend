import { api } from "../../api/axios";
import type { ShoeTypeProps } from "../ShoeType/shoeTypeController";

export interface ShoeProps {
  id?: number;
  name: string;
  shoe_type: ShoeTypeProps;
  price: number;
}

export interface ShoeForm {
  id?: number;
  name: string;
  price: number;
  shoe_type_id: number;
}

class ShoesController {
  async getShoes() {
    const response = await api.get("/shoes/");
    return response.data;
  }

  async insertShoe(shoeData: ShoeForm) {
    console.log(shoeData);
    const response = await api.post("/shoes/", {
      name: shoeData.name,
      price: shoeData.price,
      shoe_type_id: shoeData.shoe_type_id
    } as ShoeForm);
    return response.data;
  }

  async updateShoe(shoeData: ShoeForm) {
    const response = await api.put(`/shoes/${shoeData.id}/`, {
      name: shoeData.name,
      price: shoeData.price,
      shoe_type_id: shoeData.shoe_type_id
    } as ShoeForm);
    return response.data;
  }

  async deleteShoe(id: number) {
    const response = await api.delete(`/shoes/${id}/`);
    return response.data;
  }
}

export const shoesController = new ShoesController();