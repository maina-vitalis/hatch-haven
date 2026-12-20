"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { DataTable, dataTableFeatures } from "@/components/data-table";
import { formatDate, formatKes } from "@/lib/format";

import { orderStatusLabels } from "../constants";
import type { getAllOrders } from "../queries";
import { AdminOrderActions } from "./admin-order-actions";
import { OrderStatus } from "./order-status";

type Order = Awaited<ReturnType<typeof getAllOrders>>["orders"][number];

const helper = createColumnHelper<typeof dataTableFeatures, Order>();

// The value each column returns is what search and sorting use.
const columns = helper.columns([
  helper.accessor("orderNumber", {
    header: "Order",
    cell: ({ getValue }) => <span className="type-mono-sm">{getValue()}</span>,
  }),
  helper.accessor((order) => orderStatusLabels[order.status], {
    id: "status",
    header: "Status",
    cell: ({ row }) => <OrderStatus status={row.original.status} />,
  }),
  helper.accessor("createdAt", {
    header: "Date",
    sortFn: "datetime",
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  helper.accessor((order) => `${order.customerName} +${order.customerPhone}`, {
    id: "customer",
    header: "Customer",
    cell: ({ row }) => (
      <>
        <p>{row.original.customerName}</p>
        <a
          href={`tel:+${row.original.customerPhone}`}
          className="type-mono-sm text-primary hover:underline"
        >
          +{row.original.customerPhone}
        </a>
      </>
    ),
  }),
  helper.accessor(
    (order) => order.items.map((item) => item.productName).join(", "),
    {
      id: "items",
      header: "Items",
      enableSorting: false,
      cell: ({ row }) =>
        row.original.items.map((item) => (
          <p key={item.id}>
            {item.quantity} × {item.productName}
          </p>
        )),
    },
  ),
  helper.accessor(
    (order) =>
      order.deliveryMethod === "courier"
        ? (order.deliveryTown ?? "")
        : "Farm pickup",
    {
      id: "delivery",
      header: "Delivery",
      cell: ({ getValue, row }) => (
        <div className="max-w-56 whitespace-normal">
          <p>{getValue()}</p>
          <p className="text-muted-foreground">{row.original.deliveryNotes}</p>
        </div>
      ),
    },
  ),
  helper.accessor(
    ({ payments: [payment] }) =>
      payment?.status === "success"
        ? `${payment.reference ?? payment.mpesaReceiptNumber} (${payment.channel ?? "M-Pesa"})`
        : (payment?.resultDesc ?? "No result yet"),
    {
      id: "payment",
      header: "Payment",
      enableSorting: false,
      cell: ({ getValue }) => (
        <p className="max-w-56 whitespace-normal">{getValue()}</p>
      ),
    },
  ),
  helper.accessor("totalKes", {
    header: "Total",
    cell: ({ getValue }) => (
      <span className="type-mono-sm">{formatKes(getValue())}</span>
    ),
  }),
  helper.display({
    id: "actions",
    header: "Action",
    cell: ({ row }) => (
      <AdminOrderActions
        orderId={row.original.id}
        orderNumber={row.original.orderNumber}
        status={row.original.status}
      />
    ),
  }),
]);

export function AdminOrdersTable({ orders }: { orders: Order[] }) {
  return (
    <DataTable
      columns={columns}
      data={orders}
      getRowId={(order) => order.id}
      searchLabel="Search orders"
      serverPaged
    />
  );
}
