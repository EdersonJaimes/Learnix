import { useEffect, useState } from "react";
import { getCart, removeFromCart } from "../api/cart";
import "../styles/Carrito.css";
function Cart() {
  const [cart, setCart] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getCart();
        setCart(data);
      } catch (err) {
        setMsg("Error: necesitas iniciar sesión");
      }
    };
    fetchCart();
  }, []);

  const handleRemove = async (courseId) => {
    try {
      const res = await removeFromCart(courseId);
      setCart(res.cart);
      setMsg(res.msg);
    } catch (err) {
      setMsg("No se pudo eliminar el curso");
    }
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛒 Tu Carrito</h2>
      {msg && <p className="cart-message">{msg}</p>}

      {cart.length === 0 ? (
        <p className="cart-empty">Tu carrito está vacío</p>
      ) : (
        <ul className="cart-list">
          {cart.map((item) => (
            <li key={item.courseId} className="cart-item">
              <span>{item.title}</span>
              <button onClick={() => handleRemove(item.courseId)}>
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;
