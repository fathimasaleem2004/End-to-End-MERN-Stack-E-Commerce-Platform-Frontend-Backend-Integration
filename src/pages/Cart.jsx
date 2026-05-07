import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";

export default function Cart() {
  const items = useSelector(state => state.cart.items);

  return (
    <div>
      {items.map(i => (
        <CartItem key={i._id} item={i} />
      ))}
    </div>
  );
}