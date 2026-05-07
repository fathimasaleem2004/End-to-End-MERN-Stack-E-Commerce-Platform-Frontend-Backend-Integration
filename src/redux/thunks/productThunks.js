import axios from "../../api/axiosInstance";
import { setProducts } from "../slices/productSlice";

export const fetchProducts = () => async (dispatch) => {
  const res = await axios.get("/products");
  dispatch(setProducts(res.data));
};