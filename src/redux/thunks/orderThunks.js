import axios from "../../api/axiosInstance";
import { setOrders } from "../slices/orderSlice";

export const fetchOrders = () => async (dispatch) => {
  const res = await axios.get("/orders");
  dispatch(setOrders(res.data));
};