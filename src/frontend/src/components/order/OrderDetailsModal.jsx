import { useEffect, useState } from "react";
import Modal from "../common/Modal";
import Dropdown from "../common/Dropdown";
import { useTheme } from "../../theme/useTheme";
import {
  updateOrder,
  deleteOrder,
} from "../../services/orderService";

export default function OrderDetailsModal({
  isOpen,
  onClose,
  order,
  products = [],
  onUpdated,
}) {
  const theme = useTheme();

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [paymentType, setPaymentType] = useState("cod");
  const [status, setStatus] = useState("pending");
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!order) return;
setShowDeleteConfirm(false);
    setCustomerName(order.customer_name || "");
    setPaymentType(order.payment_type || "cod");
    setStatus(order.status || "pending");

    setItems(
      (order.items || []).map((item) => ({
        id: item.id,

        product: {
          label:
            item.product?.name ||
            item.product_name ||
            "Product",
          value:
            item.product?.id ||
            item.product_id,
        },

        quantity: item.quantity || 1,
        price: item.price || 0,
        discount: item.discount || 0,
        discountType: "flat",
      }))
    );
  }, [order]);

  if (!isOpen || !order) return null;

  const inputClass =
    "w-full h-9 px-3 rounded-xl border text-sm outline-none";

  const labelClass =
    "block text-[9px] font-bold uppercase mb-1 tracking-wide";

  const updateItem = (index, field, value) => {
    const updated = [...items];

    updated[index][field] = value;

    if (field === "product" && value) {
      updated[index].price = value.price || 0;
    }

    setItems(updated);
  };

  const addItem = () => {
    setItems([
      ...items,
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
    if (items.length === 1) return;

    setItems(items.filter((_, i) => i !== index));
  };

  const getItemTotal = (item) => {
    const base =
      Number(item.quantity || 0) *
      Number(item.price || 0);

    const discount =
      item.discountType === "percent"
        ? (base * Number(item.discount || 0)) / 100
        : Number(item.discount || 0);

    return Math.max(0, base - discount);
  };

  const grandTotal = items.reduce(
    (sum, item) => sum + getItemTotal(item),
    0
  );

  // -----------------------------
  // SAVE ORDER
  // -----------------------------
  const handleSave = async () => {
    try {
      const payload = {
        customer_name: customerName,
        payment_type: paymentType,
        status,

        items: items.map((item) => ({
          product_id: item.product?.value,
          quantity: parseFloat(item.quantity),
price: parseFloat(item.price),
discount: parseFloat(item.discount || 0),
        })),
      };

      console.log("UPDATE PAYLOAD", payload);

      await updateOrder(order.id, payload);
if (onUpdated) {
  await onUpdated();
}
      onClose();
    } catch (err) {
      console.error("UPDATE FAILED", err);
    }
  };

  // -----------------------------
  // DELETE ORDER
  // -----------------------------
  const handleDelete = async () => {
    try {
      await deleteOrder(order.id);

      setShowDeleteConfirm(false);

      if (onUpdated) {
  await onUpdated();
}

      onClose();
    } catch (err) {
      console.error("DELETE FAILED", err);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
    >
      <div
  className="
    w-full
    rounded-2xl
    overflow-hidden
    shadow-2xl
    max-h-[90vh]
    flex
    flex-col
  "
        style={{
          backgroundColor: theme.card,
          border: `1px solid ${theme.border}`,
        }}
      >
        {/* HEADER */}
        <div
          className="px-5 py-4 border-b flex items-center justify-between"
          style={{
            borderColor: theme.border,
          }}
        >
          <div>
            <h2
              className="text-lg font-bold"
              style={{ color: theme.text }}
            >
              Order #{order.id}
            </h2>

            <p
              className="text-xs mt-1"
              style={{ color: theme.muted }}
            >
              Edit order details
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-xl"
            style={{ color: theme.muted }}
          >
            ×
          </button>
        </div>

        {/* BODY */}
        <div className="p-5 space-y-5 overflow-y-auto flex-1">
          {/* CUSTOMER */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                className={labelClass}
                style={{ color: theme.muted }}
              >
                Customer
              </label>

              <input
                value={customerName}
                onChange={(e) =>
                  setCustomerName(e.target.value)
                }
                className={inputClass}
                style={{
                  backgroundColor: theme.inputBg,
                  borderColor: theme.border,
                  color: theme.text,
                }}
              />
            </div>

            <div>
              <label
                className={labelClass}
                style={{ color: theme.muted }}
              >
                Payment
              </label>

              <Dropdown
                items={[
                  {
                    label: "COD",
                    value: "cod",
                  },
                  {
                    label: "Online",
                    value: "prepaid",
                  },
                ]}
                value={paymentType}
                onSelect={(item) =>
                  setPaymentType(item.value)
                }
              />
            </div>
          </div>

          {/* STATUS */}
          <div>
            <label
              className={labelClass}
              style={{ color: theme.muted }}
            >
              Order Status
            </label>

            <Dropdown
              items={[
                {
                  label: "Pending",
                  value: "pending",
                },
                {
                  label: "Completed",
                  value: "completed",
                },
                {
                  label: "Cancelled",
                  value: "cancelled",
                },
              ]}
              value={status}
              onSelect={(item) =>
                setStatus(item.value)
              }
            />
          </div>

          {/* ITEMS */}
          <div className="space-y-6">
            {items.map((item, index) => (
              <div
                key={index}
                className="p-4 rounded-2xl border"
                style={{
                  borderColor: theme.border,
                  backgroundColor: theme.secondary,
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-xs font-bold uppercase"
                    style={{
                      color: theme.primary,
                    }}
                  >
                    Item #{index + 1}
                  </span>

                  {items.length > 1 && (
                    <button
                      onClick={() =>
                        removeItem(index)
                      }
                      className="text-xs font-bold"
                      style={{
                        color: "#ef4444",
                      }}
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {/* PRODUCT */}
                  <Dropdown
                    items={products.map((p) => ({
                      label: p.name,
                      value: p.id,
                      price: p.default_price,
                    }))}
                    value={item.product?.value}
                    placeholder="Select Product"
                    onSelect={(val) =>
                      updateItem(
                        index,
                        "product",
                        val
                      )
                    }
                  />

                  {/* QTY / PRICE / TOTAL */}
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(
                          index,
                          "quantity",
                          Number(e.target.value)
                        )
                      }
                      className={inputClass}
                      style={{
                        backgroundColor:
                          theme.inputBg,
                        borderColor: theme.border,
                        color: theme.text,
                      }}
                    />

                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) =>
                        updateItem(
                          index,
                          "price",
                          Number(e.target.value)
                        )
                      }
                      className={inputClass}
                      style={{
                        backgroundColor:
                          theme.inputBg,
                        borderColor: theme.border,
                        color: theme.text,
                      }}
                    />

                    <div
                      className="flex items-center justify-end font-bold text-sm"
                      style={{
                        color: theme.text,
                      }}
                    >
                      ₹{getItemTotal(item)}
                    </div>
                  </div>

                  {/* DISCOUNT */}
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={item.discount}
                      placeholder="Discount"
                      onChange={(e) =>
                        updateItem(
                          index,
                          "discount",
                          Number(e.target.value)
                        )
                      }
                      className={inputClass}
                      style={{
                        backgroundColor:
                          theme.inputBg,
                        borderColor: theme.border,
                        color: theme.text,
                      }}
                    />

                    <Dropdown
                      items={[
                        {
                          label: "Flat",
                          value: "flat",
                        },
                        {
                          label: "Percent",
                          value: "percent",
                        },
                      ]}
                      value={item.discountType}
                      onSelect={(val) =>
                        updateItem(
                          index,
                          "discountType",
                          val.value
                        )
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ADD ITEM */}
          <button
            onClick={addItem}
            className="w-full h-9 rounded-2xl border-2 border-dashed text-sm font-bold transition-all"
            style={{
              borderColor: theme.border,
              color: theme.primary,
            }}
          >
            + Add Item
          </button>
        </div>

        {/* FOOTER */}
        <div
          className="px-5 py-4 border-t flex items-center justify-between"
          style={{
            borderColor: theme.border,
            backgroundColor: theme.card,
          }}
        >
          <div>
            <div
              className="text-[10px] uppercase font-bold"
              style={{ color: theme.muted }}
            >
              Total
            </div>

            <div
              className="text-xl font-black"
              style={{ color: theme.text }}
            >
              ₹{grandTotal}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() =>
                setShowDeleteConfirm(true)
              }
              className="h-9 px-4 rounded-xl text-xs font-bold"
              style={{
                backgroundColor: "#ef4444",
                color: "white",
              }}
            >
              Delete
            </button>

            <button
              onClick={handleSave}
              className="h-9 px-6 rounded-xl text-sm font-bold"
              style={{
                backgroundColor: theme.primary,
                color: theme.buttonText,
              }}
            >
              Save Changes
            </button>
          </div>
        </div>

        {/* DELETE CONFIRM */}
        {showDeleteConfirm && (
          <div
            className="mx-5 mb-5 p-4 rounded-2xl border"
            style={{
              backgroundColor: theme.secondary,
              borderColor: theme.border,
            }}
          >
            <p
              className="text-sm font-medium mb-4"
              style={{ color: theme.text }}
            >
              Delete this order permanently?
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() =>
                  setShowDeleteConfirm(false)
                }
                className="h-9 px-4 rounded-xl text-xs font-bold border"
                style={{
                  borderColor: theme.border,
                  color: theme.text,
                }}
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="h-9 px-4 rounded-xl text-xs font-bold"
                style={{
                  backgroundColor: "#ef4444",
                  color: "white",
                }}
              >
                Confirm Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}