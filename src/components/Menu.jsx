
import { useMemo, useState } from "react";
import { ShoppingBag, Plus, Minus, X } from "lucide-react";
import "./Menu.css";

const WHATSAPP = "5514981894349";

const categories = [
  "Todos",
  "Entradas",
  "Pratos principais",
  "Bebidas",
  "Sobremesas",
];

const products = [
  {
    id: 1,
    name: "Bruschetta da casa",
    description: "Pão artesanal, tomate fresco, manjericão e azeite.",
    price: 24,
    category: "Entradas",
    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2,
    name: "Risoto de cogumelos",
    description: "Arroz arbóreo, cogumelos frescos e parmesão.",
    price: 48,
    category: "Pratos principais",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    name: "Filé com purê rústico",
    description: "Filé grelhado, purê de batatas e molho da casa.",
    price: 62,
    category: "Pratos principais",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4,
    name: "Nhoque artesanal",
    description: "Nhoque de batata com molho de tomate fresco.",
    price: 45,
    category: "Pratos principais",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 5,
    name: "Limonada natural",
    description: "Limão fresco, água gelada e um toque de hortelã.",
    price: 12,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 6,
    name: "Suco de laranja",
    description: "Suco natural preparado na hora.",
    price: 14,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 7,
    name: "Brownie com chocolate",
    description: "Brownie artesanal com calda de chocolate.",
    price: 22,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 8,
    name: "Cheesecake de frutas",
    description: "Cheesecake cremoso com frutas da estação.",
    price: 25,
    category: "Sobremesas",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=85",
  },
];

function Menu() {
  const [category, setCategory] = useState("Todos");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts = products.filter(
    (product) =>
      category === "Todos" || product.category === category
  );

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const itemCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  function addProduct(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  }

  function removeProduct(id) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function sendOrder() {
    if (!cart.length) return;

    const message = [
      "Olá! Gostaria de fazer um pedido no Saborê.",
      "",
      ...cart.map(
        (item) =>
          `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2).replace(".", ",")}`
      ),
      "",
      `Total: R$ ${total.toFixed(2).replace(".", ",")}`,
      "",
      "Gostaria de confirmar a disponibilidade. Obrigado!",
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section className="interactive-menu">
      <div className="menu-header">
        <div>
          <span className="eyebrow">ESCOLHA SEUS FAVORITOS</span>
          <h2>Nosso cardápio</h2>
          <p>Preparado com cuidado, servido com carinho.</p>
        </div>

        <button
          className="cart-trigger"
          onClick={() => setCartOpen(true)}
          aria-label="Abrir sacola de pedidos"
        >
          <ShoppingBag size={19} />
          <span>Sua sacola</span>
          <strong>{itemCount}</strong>
        </button>
      </div>

      <div className="category-list">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "category-button active" : "category-button"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="menu-products">
        {filteredProducts.map((product) => (
          <article className="menu-product" key={product.id}>
            <img src={product.image} alt={product.name} />

            <div className="menu-product-info">
              <span className="product-category">{product.category}</span>
              <h3>{product.name}</h3>
              <p>{product.description}</p>

              <div className="product-footer">
                <strong>
                  R$ {product.price.toFixed(2).replace(".", ",")}
                </strong>

                <button
                  className="add-product"
                  onClick={() => addProduct(product)}
                  aria-label={`Adicionar ${product.name}`}
                >
                  <Plus size={17} />
                  Adicionar
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
          <aside
            className="cart-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-heading">
              <div>
                <span className="eyebrow">SEU PEDIDO</span>
                <h2>Sua sacola</h2>
              </div>

              <button
                className="close-cart"
                onClick={() => setCartOpen(false)}
                aria-label="Fechar sacola"
              >
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={35} />
                <p>Sua sacola ainda está vazia.</p>
                <span>Adicione seus pratos favoritos.</span>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div>
                        <h3>{item.name}</h3>
                        <span>
                          R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                        </span>
                      </div>

                      <div className="quantity-control">
                        <button onClick={() => removeProduct(item.id)} aria-label={`Remover uma unidade de ${item.name}`}>
                          <Minus size={14} />
                        </button>

                        <strong>{item.quantity}</strong>

                        <button onClick={() => addProduct(item)} aria-label={`Adicionar uma unidade de ${item.name}`}>
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <span>Total do pedido</span>
                  <strong>
                    R$ {total.toFixed(2).replace(".", ",")}
                  </strong>
                </div>

                <button className="checkout-button" onClick={sendOrder}>
                  Continuar pelo WhatsApp
                </button>

                <p className="cart-disclaimer">
                  O pedido será enviado para confirmação pelo restaurante.
                </p>
              </>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}

export default Menu;