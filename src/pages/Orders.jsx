import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../redux/thunks/orderThunks";

export default function Orders() {
  const dispatch = useDispatch();
  const orders = useSelector(state => state.orders.items);

  useEffect(() => {
    dispatch(fetchOrders());
  }, []);

  return (
    <div>
      {orders.map(o => (
        <div key={o._id}>{o.total}</div>
      ))}
    </div>
  );
}