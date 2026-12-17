// How long items are held for a customer who has not paid yet.
export const RESERVATION_MINUTES = 10;

export const orderStatusLabels = {
  pending_payment: "Awaiting Payment",
  paid: "Paid",
  preparing: "Preparing",
  dispatched: "Dispatched",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const nextOrderStatus = {
  paid: "preparing",
  preparing: "dispatched",
  dispatched: "completed",
} as const;
