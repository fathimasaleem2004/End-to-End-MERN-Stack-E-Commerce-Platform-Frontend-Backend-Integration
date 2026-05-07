import { useDispatch } from "react-redux";
import { removeFromCart } from "../redux/slices/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div>
      <h4>{item.name}</h4>
      <button onClick={() => dispatch(removeFromCart(item._id))}>
        Remove
      </button>
    </div>
  );
}