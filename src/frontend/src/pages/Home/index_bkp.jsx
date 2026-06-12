import { useEffect, useState } from "react";
import { getProducts, createProduct } from "../../services/productService";
import {
  createOrder,
  getOrders,
  updateOrder,
  deleteOrder,
} from "../../services/orderService";
import Modal from "../../components/common/Modal";
import Dropdown from "../../components/common/Dropdown";
import { useTheme } from "../../theme/useTheme";
import OrderDetailsModal from "../../components/order/OrderDetailsModal";
export default function Home() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const theme = useTheme();
  // Timeline Filter State
  const [selectedTimeline, setSelectedTimeline] = useState("all");

  // Product Form
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // Order Form
  const [customerName, setCustomerName] = useState("");
  const [paymentType, setPaymentType] = useState("cod");
  const [orderItems, setOrderItems] = useState([
    { product: null, quantity: 1, price: 0, discount: 0, discountType: "flat" },
  ]);

  // Order Update
  const [selectedOrder, setSelectedOrder] = useState(null);

const [showOrderDetails, setShowOrderDetails] = useState(false);

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, []);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data || []);
  };

 const loadOrders = async () => {
  try {
    const data = await getOrders();

    console.log("REFRESHED ORDERS", data);

    setOrders([...data]);

    return data;
  } catch (err) {
    console.error(err);
  }
};
  const handleUpdateOrder = async (orderId, payload) => {
  try {
    await updateOrder(orderId, payload);

    await loadOrders();

    setShowOrderDetails(false);
  } catch (err) {
    console.error("Update failed", err);
  }
};

const handleDeleteOrder = async (orderId) => {
  try {
    await deleteOrder(orderId);

    await loadOrders();

    setShowOrderDetails(false);
  } catch (err) {
    console.error("Delete failed", err);
  }
};

  // ---------------------------------------------------------
  // TIMELINE FILTER LOGIC (Calculated dynamically on render)
  // ---------------------------------------------------------
  const getFilteredOrdersCount = () => {
    if (selectedTimeline === "all") return orders.length;

    const now = new Date();
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
    );

    const filtered = orders.filter((order) => {
      if (!order.created_at) return false;
      const orderDate = new Date(order.created_at);

      if (selectedTimeline === "week") {
        // Calculate days since last Sunday
        const distanceToSunday = now.getDay();
        const startOfWeek = new Date(startOfToday);
        startOfWeek.setDate(startOfToday.getDate() - distanceToSunday);
        return orderDate >= startOfWeek;
      }

      if (selectedTimeline === "month") {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        return orderDate >= startOfMonth;
      }

      if (selectedTimeline === "year") {
        const startOfYear = new Date(now.getFullYear(), 0, 1);
        return orderDate >= startOfYear;
      }

      return true;
    });

    return filtered.length;
  };

  // ---------------------------------------------------------
  // RECENT ORDERS SLICER (Gets the 5 newest items based on id/date)
  // ---------------------------------------------------------
  const getRecentOrders = () => {
    return [...orders]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 3);
  };

  const updateItem = (index, field, value) => {
    const updated = [...orderItems];
    updated[index][field] = value;
    if (field === "product" && value) {
      updated[index].price = value.price;
    }
    setOrderItems(updated);
  };

  const addNewItem = () => {
    setOrderItems([
      ...orderItems,
      {
        product: null,
        quantity: 1,
        price: 0,
        discount: 0,
        discountType: "flat",
      },
    ]);
  };

  const removeItem = (index) => {
    if (orderItems.length > 1) {
      setOrderItems(orderItems.filter((_, i) => i !== index));
    }
  };

  const getItemTotal = (item) => {
    if (!item.product) return 0;
    const base = item.price * item.quantity;
    const discountAmt =
      item.discountType === "percent"
        ? (base * item.discount) / 100
        : item.discount;
    return Math.max(0, base - (discountAmt || 0));
  };

  const handleCreateOrder = async () => {
    const validItems = orderItems.filter((i) => i.product && i.product.value);

    if (validItems.length === 0 || !customerName.trim()) {
      alert(
        "Please ensure customer name and at least one product are selected.",
      );
      return;
    }

    const payload = {
      customer_name: customerName.trim(),
      payment_type: paymentType,
      items: validItems.map((item) => {
        const qty = parseFloat(item.quantity) || 0;
        const prc = parseFloat(item.price) || 0;
        const dscInput = parseFloat(item.discount) || 0;

        const calculatedDiscount =
          item.discountType === "percent"
            ? (prc * qty * dscInput) / 100
            : dscInput;

        return {
          product_id: parseInt(item.product.value),
          quantity: qty,
          price: prc,
          discount: calculatedDiscount || 0.0,
        };
      }),
    };

    try {
      await createOrder(payload);
      setCustomerName("");
      setPaymentType("cod");
      setOrderItems([
        {
          product: null,
          quantity: 1,
          price: 0,
          discount: 0,
          discountType: "flat",
        },
      ]);
      setShowOrderModal(false);
      loadOrders();
    } catch (error) {
      console.error("Order Error:", error);
    }
  };

  const handleCreateProduct = async () => {
    if (!name || price === "" || price < 0) return;
    await createProduct({ name, default_price: price });
    setName("");
    setPrice("");
    setShowProductModal(false);
    loadProducts();
  };

  const grandTotal = orderItems.reduce(
    (sum, item) => sum + getItemTotal(item),
    0,
  );

  // Professional UI variables
  const inputClass = "w-full h-7 px-3 border rounded-lg text-sm outline-none";
  const labelClass =
    "block text-[10px] font-bold uppercase mb-1 tracking-tight";
const labelStyle = {
  color: theme.text,
};
  // Helper for status styling badges
  const getStatusBadgeClass = (status) => {
    const normalize = status?.toLowerCase() || "pending";
    if (normalize === "completed" || normalize === "delivered")
      return "bg-green-50 text-green-700 border-green-200";
    if (normalize === "cancelled")
      return "bg-red-50 text-red-700 border-red-200";
    return "bg-amber-50 text-amber-700 border-amber-200"; // default/pending status
  };

  return (
    <div
      className="w-full min-h-screen transition-all duration-300"
      style={{
        backgroundColor: theme.secondary,
      }}
    >
      <div className="p-6 w-full">
        {/* HEADER SECTION */}
        <div className="mb-6">
          {/* TOP ROW */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* LEFT SIDE - BRAND */}
            <div className="min-w-0">
              <div className="flex items-baseline gap-2 whitespace-nowrap overflow-hidden">
                <h1
                  className="text-2xl md:text-2xl font-bold truncate"
                  style={{ color: theme.text }}
                >
                  {localStorage.getItem(
    "BUSINESS_NAME"
  )}
                </h1>

                <span
                  className="text-[9px] md:text-xs font-medium truncate"
                  style={{ color: theme.primary }}
                >
                  powered by smobiz
                </span>
              </div>
            </div>

            {/* DESKTOP BUTTONS */}
            <div className="hidden md:flex gap-2">
              <button
                onClick={() => setShowProductModal(true)}
                className="h-9 px-4 text-xs font-bold rounded-lg transition border"
                style={{
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                  color: theme.text,
                }}
              >
                Add Product
              </button>

              <button
                onClick={() => setShowOrderModal(true)}
                className="h-9 px-4 text-xs font-bold rounded-lg transition"
                style={{
                  backgroundColor: theme.primary,
                  color: theme.buttonText,
                }}
              >
                New Order
              </button>
            </div>
          </div>
</div>
          {/* MOBILE BUTTONS */}
          <div className="md:hidden gap-2 mt-3">
            <button
              onClick={() => setShowOrderModal(true)}
              className="h-9 px-4 text-xs font-bold rounded-lg transition w-full"
              style={{
                backgroundColor: theme.card,
                borderColor: theme.border,
                color: theme.text,
                
              }}
            >
              New Order
            </button>
          </div>
          <div className="md:hidden gap-2 mt-3 ">
            <button
              onClick={() => setShowProductModal(true)}
              className="h-9 px-4 text-xs font-bold rounded-lg transition border w-full"
              style={{
                backgroundColor: theme.primary,
                color: theme.buttonText,
              }}
            >
              Add Product
            </button>
          </div>
          
        

        {/* RECENT ORDERS TABLE LIST SECTION */}
        <div
          className="border rounded-xl overflow-hidden shadow-sm mt-6"
          style={{
            backgroundColor: theme.card,
            borderColor: theme.border,
          }}
        >
          <div
            className="px-5 py-4 border-b"
            style={{
              backgroundColor: theme.secondary,
              borderColor: theme.border,
            }}
          >
            <h3
              className="text-sm font-bold tracking-tight"
              style={{ color: theme.text }}
            >
              Recent Activity (Last 3 Orders)
            </h3>
          </div>
          <div className="divide-y divide-gray-100 overflow-x-auto">
            {getRecentOrders().length === 0 ? (
              <div className="p-6 text-center text-sm text-gray-400">
                No orders logged yet. Close an order to populate your timeline.
              </div>
            ) : (
              getRecentOrders().map((order) => (
                <div
                  key={order.id}
                    onClick={() => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  }}
                  className="cursor-pointer p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 hover:bg-gray-50/50 transition"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-sm font-bold"
                        style={{ color: theme.text }}
                      >
                        #ORD-{order.id}
                      </span>
                      <span
                        className="text-xs font-medium"
                        style={{ color: theme.muted }}
                      >
                        by {order.customer_name || "Walk-in Guest"}
                      </span>
                    </div>
                    <p className="text-xs" style={{ color: theme.muted }}>
                      {order.created_at
                        ? new Date(order.created_at).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit",
                            },
                          )
                        : "Just now"}
                    </p>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                    <span
                      className="text-sm font-black"
                      style={{ color: theme.text }}
                    >
                      ₹{order.total_amount?.toLocaleString("en-IN") || 0}
                    </span>
                    <span
                      className={`px-2.5 py-1 text-[11px] font-bold tracking-wide rounded-full border ${getStatusBadgeClass(order.status)}`}
                    >
                      {order.status || "Pending"}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ORDER MODAL */}
        <Modal isOpen={showOrderModal} onClose={() => setShowOrderModal(false)}>
          <div
         
            className="rounded-xl shadow-xl w-[95%] max-w-[500px] mx-auto overflow-hidden"
            style={{
              backgroundColor: theme.card,
            }}
          >
            {/* HEADER */}
            <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-base font-bold  tracking-tight" 
              style={{ color: theme.text }}>
                New Order
              </h2>
              <button
                onClick={() => setShowOrderModal(false)}
                className=" text-xl leading-none"
                style={{ color: theme.muted }}
              >
                &times;
              </button>
            </div>

            {/* BODY */}
            <div className="p-5 overflow-y-auto max-h-[60vh] space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} style={labelStyle}>Customer</label>
                  <input
                    className={inputClass}
                    style={{
                      backgroundColor: theme.inputBg,
                      borderColor: theme.border,
                      color: theme.text,
                    }}
                    placeholder="John Doe"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass} style={labelStyle}>Payment</label>
                  <Dropdown
                    items={[
                      { label: "COD", value: "cod" },
                      { label: "Online", value: "prepaid" },
                    ]}
                    value={paymentType}
                    onSelect={(item) => setPaymentType(item.value)}
                  />
                </div>
              </div>

              <div className="space-y-6">
                {orderItems.map((item, index) => (
                  <div
                    key={index}
                    className="pt-4 border-t border-gray-100 first:border-0 first:pt-0"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span
                        className="text-[10px] font-black uppercase"
                        style={{
                          color: theme.primary,
                        }}
                      >
                        Item #{index + 1}
                      </span>
                      {orderItems.length > 1 && (
                        <button
                          onClick={() => removeItem(index)}
                          className="text-[10px] font-bold text-red-400 uppercase"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">
                      <Dropdown
                        items={products.map((p) => ({
                          label: p.name,
                          value: p.id,
                          price: p.default_price,
                        }))}
                        value={item.product?.value}
                        placeholder="Select Product"
                        onSelect={(val) => updateItem(index, "product", val)}
                      />

                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className={labelClass} style={labelStyle}>Qty</label>
                          <input
                            type="number"
                            className={inputClass}
                            style={{
                              backgroundColor: theme.inputBg,
                              borderColor: theme.border,
                              color: theme.text,
                            }}
                            value={item.quantity}
                            onChange={(e) =>
                              updateItem(
                                index,
                                "quantity",
                                parseFloat(e.target.value) || 0,
                              )
                            }
                          />
                        </div>
                        <div>
                          <label className={labelClass} style={labelStyle}>Price</label>
                          <input
                            type="number"
                            className={inputClass}
                            style={{
                              backgroundColor: theme.inputBg,
                              borderColor: theme.border,
                              color: theme.text,
                            }}
                            value={item.price}
                            onChange={(e) =>
                              updateItem(
                                index,
                                "price",
                                parseFloat(e.target.value) || 0,
                              )
                            }
                          />
                        </div>
                        <div className="text-right">
                          <label className={labelClass} style={labelStyle}>Subtotal</label>
                          <div className="h-9 flex items-center justify-end font-bold text-sm "
                          style={{ color: theme.text }}>
                            ₹{getItemTotal(item)}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          className={inputClass}
                          style={{
                            backgroundColor: theme.inputBg,
                            borderColor: theme.border,
                            color: theme.text,
                          }}
                          placeholder="Discount"
                          value={item.discount}
                          onChange={(e) =>
                            updateItem(
                              index,
                              "discount",
                              parseFloat(e.target.value) || 0,
                            )
                          }
                        />
                        <Dropdown
                          items={[
                            { label: "Flat", value: "flat" },
                            { label: "Percent", value: "percent" },
                          ]}
                          value={item.discountType}
                          onSelect={(val) =>
                            updateItem(index, "discountType", val)
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={addNewItem}
                className="w-full py-2 border-2 border-dashed border-gray-100 rounded-lg  text-[10px] font-bold uppercase tracking-widest hover:text-blue-500 hover:border-blue-100 transition-all"
              
              style={{
  borderColor: theme.border,
  color: theme.muted,
}}>
                + Add More Product
              </button>
            </div>

            {/* FOOTER */}
            <div
              className="px-5 py-4 border-t flex items-center justify-between"
              style={{
                backgroundColor: theme.card,
                borderColor: theme.border,
              }}
            >
              <div>
                <span
                  className="block text-[9px] font-bold uppercase"
                  style={{
                    color: theme.muted,
                  }}
                >
                  Total
                </span>
                <span
                  className="text-lg font-black leading-none"
                  style={{
                    color: theme.text,
                  }}
                >
                  ₹{grandTotal}
                </span>
              </div>
              <button
                disabled={!customerName || orderItems.some((i) => !i.product)}
                onClick={handleCreateOrder}
                className="h-8 px-8 text-xs font-bold rounded-lg disabled:opacity-30 transition-all shadow-md active:scale-95"
                style={{
                  backgroundColor: theme.primary,
                  color: theme.buttonText,
                }}
              >
                Place Order
              </button>
            </div>
          </div>
        </Modal>

        {/* PRODUCT MODAL */}
        <Modal
          isOpen={showProductModal}
          onClose={() => setShowProductModal(false)}
        >
          <div
       
            className="relative bg-white rounded-xl shadow-xl w-[95%] max-w-[400px] mx-auto overflow-hidden p-5 space-y-4"
            style={{
              backgroundColor: theme.card,
            }}
          >
            <button
              onClick={() => setShowProductModal(false)}
              type="button"
              className="absolute top-4 right-4  bg-transparent p-1.5 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none"
              style={{ color: theme.muted }}
              aria-label="Close modal"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <h2 className="text-base font-bold "
            style={{ color: theme.text }}>
              New Product
            </h2>

            <input
              className={inputClass}
              style={{
                backgroundColor: theme.inputBg,
                borderColor: theme.border,
                color: theme.text,
              }}
              placeholder="Product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="number"
              className={inputClass}
              style={{
                backgroundColor: theme.inputBg,
                borderColor: theme.border,
                color: theme.text,
              }}
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
            />

            <button
              className="w-full h-8 font-bold rounded-lg"
              style={{
                backgroundColor: theme.primary,
                color: theme.buttonText,
              }}
              onClick={handleCreateProduct}
            >
              Save Product
            </button>
          </div>
        </Modal>
      </div>
      <OrderDetailsModal
  isOpen={showOrderDetails}
  onClose={() => setShowOrderDetails(false)}
  order={selectedOrder}
  products={products}
  onUpdated={loadOrders}
/>
    </div>
  );
}
