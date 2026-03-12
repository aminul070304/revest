import axios from "axios";

export async function getProduct(productId:string){

  const res = await axios.get(
    `http://localhost:3000/products/${productId}`
  );

  return res.data;
}