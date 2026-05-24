import { useCart } from "../context/CartContext";

const CartIcon = ({ className = "h-6 w-6", badgeClassName = "bg-red-500" }) => {
  const { cart } = useCart();
  const itemCount =
    cart?.items?.reduce((total, item) => total + item.quantity, 0) || 0;

  return (
    <div className="relative inline-flex">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 8h14l-1.2 11.2A2 2 0 0115.81 21H8.19a2 2 0 01-1.99-1.8L5 8z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 8V6a3 3 0 116 0v2"
        />
      </svg>
      {itemCount > 0 && (
        <span
          className={`absolute -top-2 -right-2 text-white text-[10px] font-medium rounded-full h-4 min-w-4 px-0.5 flex items-center justify-center ${badgeClassName}`}
        >
          {itemCount}
        </span>
      )}
    </div>
  );
};

export default CartIcon;
