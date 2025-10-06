


// // ✅ Load the Razorpay checkout script dynamically
// export const loadRazorpayScript = () => {
//   return new Promise((resolve) => {
//     const script = document.createElement("script");
//     script.src = "https://checkout.razorpay.com/v1/checkout.js";
//     script.onload = () => resolve(true);
//     script.onerror = () => resolve(false);
//     document.body.appendChild(script);
//   });
// };

// // ✅ Open Razorpay checkout popup
// export const openRazorpayCheckout = ({ key, order, onSuccess, onFailure }) => {
//   const options = {
//     key,
//     amount: order.amount,
//     currency: order.currency,
//     name: "ShareMart Rentals",
//     description: "House Booking Payment",
//     order_id: order.id,
//     handler: function (response) {
//       onSuccess(response);
//     },
//     prefill: {
//       name: "",
//       email: "",
//       contact: "",
//     },
//     theme: {
//       color: "#5b86e5",
//     },
//   };

//   const razor = new window.Razorpay(options);
//   razor.on("payment.failed", (err) => {
//     onFailure(err.error);
//   });
//   razor.open();
// };
//////////////////////
// ✅ Load the Razorpay checkout script dynamically
export const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

// ✅ Open Razorpay checkout popup
export const openRazorpayCheckout = ({ key, order, onSuccess, onFailure }) => {
  const options = {
    key,
    amount: order.amount,
    currency: order.currency,
    name: "ShareMart Rentals",
    description: "House Booking Payment",
    order_id: order.id,
    handler: function (response) {
      onSuccess(response);
    },
    prefill: {
      name: "",
      email: "",
      contact: "",
    },
    theme: {
      color: "#5b86e5",
    },
  };

  const razor = new window.Razorpay(options);
  razor.on("payment.failed", (err) => {
    onFailure(err.error);
  });
  razor.open();
};
