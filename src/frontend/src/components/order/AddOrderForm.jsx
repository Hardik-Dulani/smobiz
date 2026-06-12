import { useEffect, useState } from "react";
import { getProducts, createProduct } from "../../services/productService";
import { createOrder } from "../../schemas/order_service";
import { useTheme } from "../../theme/useTheme";

export default function AddOrderForm() {
  const theme = useTheme();

  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [customerName, setCustomerName] = useState("");

  const [newProductName, setNewProductName] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data || []);
  };

  const handleSelectProduct = (id) => {
    if (id === "new") {
      setSelectedProduct(null);
      setPrice(0);
      return;
    }

    const product = products.find((p) => p.id == id);

    setSelectedProduct(product);

    if (product) {
      setPrice(product.default_price);
    }
  };

  // ---------------------------------------------------
  // CREATE PRODUCT
  // ---------------------------------------------------
  const handleCreateProduct = async () => {
    if (!newProductName || !price) return;

    try {
      const product = await createProduct({
        payload: {
          name: newProductName,
          default_price: Number(price),
          stock: 0,
        },
        user: {},
      });

      setProducts((prev) => [...prev, product]);

      setSelectedProduct(product);

      setNewProductName("");
    } catch (err) {
      console.error("CREATE PRODUCT ERROR", err);
    }
  };

  // ---------------------------------------------------
  // TOTAL
  // ---------------------------------------------------
  const total =
    Number(price || 0) * Number(quantity || 0) -
    Number(discount || 0);

  // ---------------------------------------------------
  // CREATE ORDER
  // ---------------------------------------------------
  const handleSubmit = async () => {
    if (!selectedProduct) return;

    try {
      await createOrder({
        payload: {
          product_id: selectedProduct.id,
          quantity: Number(quantity),
          price: Number(price),
          discount: Number(discount || 0),
          customer_name: customerName,
        },
        user: {},
      });

      // reset
      setQuantity(1);
      setDiscount(0);
      setCustomerName("");
    } catch (err) {
      console.error("CREATE ORDER ERROR", err);
    }
  };

  // ---------------------------------------------------
  // STYLES
  // ---------------------------------------------------
  const inputStyle = {
    backgroundColor: theme.inputBg,
    borderColor: theme.border,
    color: theme.text,
  };

  const inputClass =
    "w-full p-3 rounded-xl border outline-none";

  return (
    <div className="max-w-md mx-auto p-4 space-y-4">
      {/* TITLE */}
      <h1
        className="text-xl font-semibold text-center"
        style={{ color: theme.text }}
      >
        Add Order
      </h1>

      {/* PRODUCT */}
      <select
        className={inputClass}
        style={inputStyle}
        onChange={(e) => handleSelectProduct(e.target.value)}
      >
        <option value="">Select Product</option>

        {products.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}

        <option value="new">+ Add New Product</option>
      </select>

      {/* NEW PRODUCT */}
      {!selectedProduct && (
        <div className="space-y-2">
          <input
            className={inputClass}
            style={inputStyle}
            placeholder="New product name"
            value={newProductName}
            onChange={(e) =>
              setNewProductName(e.target.value)
            }
          />

          <input
            type="number"
            className={inputClass}
            style={inputStyle}
            placeholder="Price"
            value={price}
            onChange={(e) =>
              setPrice(
                e.target.value === ""
                  ? ""
                  : parseFloat(e.target.value)
              )
            }
          />

          <button
            className="w-full p-3 rounded-xl font-semibold"
            style={{
              backgroundColor: theme.primary,
              color: theme.buttonText,
            }}
            onClick={handleCreateProduct}
          >
            Save Product
          </button>
        </div>
      )}

      {/* QUANTITY */}
      <input
        type="number"
        className={inputClass}
        style={inputStyle}
        placeholder="Quantity"
        value={quantity}
        onChange={(e) =>
          setQuantity(
            e.target.value === ""
              ? ""
              : parseFloat(e.target.value)
          )
        }
      />

      {/* PRICE */}
      <input
        type="number"
        className={inputClass}
        style={inputStyle}
        placeholder="Price"
        value={price}
        onChange={(e) =>
          setPrice(
            e.target.value === ""
              ? ""
              : parseFloat(e.target.value)
          )
        }
      />

      {/* DISCOUNT */}
      <input
        type="number"
        className={inputClass}
        style={inputStyle}
        placeholder="Discount"
        value={discount}
        onChange={(e) =>
          setDiscount(
            e.target.value === ""
              ? ""
              : parseFloat(e.target.value)
          )
        }
      />

      {/* CUSTOMER */}
      <input
        className={inputClass}
        style={inputStyle}
        placeholder="Customer name"
        value={customerName}
        onChange={(e) =>
          setCustomerName(e.target.value)
        }
      />

      {/* TOTAL */}
      <div
        className="text-center text-lg font-semibold mt-2"
        style={{ color: theme.text }}
      >
        Total: ₹ {total}
      </div>

      {/* SUBMIT */}
      <button
        className="w-full p-3 rounded-xl font-semibold mt-2"
        style={{
          backgroundColor: theme.primary,
          color: theme.buttonText,
        }}
        onClick={handleSubmit}
      >
        Add Order
      </button>
    </div>
  );
}