export interface Topic {
  name: string;
  size: string;
}

export const topics: Topic[] = [
  { name: "__redpanda_connect_logs", size: "2.72 MiB" },
  { name: "__redpanda_connect_status", size: "8.44 MiB" },
  { name: "redleader-metric-events", size: "348.64 KiB" },
  { name: "redleader-slack-input", size: "787.89 KiB" },
  { name: "redleader-user-mapping", size: "7.35 MiB" },
  { name: "analytics-clickstream", size: "15.23 MiB" },
  { name: "analytics-user-behavior", size: "12.67 MiB" },
  { name: "payment-transactions", size: "45.89 MiB" },
  { name: "payment-refunds", size: "512.34 KiB" },
  { name: "order-events", size: "23.45 MiB" },
  { name: "inventory-updates", size: "9.87 MiB" },
  { name: "customer-notifications", size: "5.44 MiB" },
  { name: "email-delivery-status", size: "923.12 KiB" },
  { name: "webhook-events", size: "6.78 MiB" },
  { name: "audit-logs", size: "18.92 MiB" },
  { name: "system-metrics", size: "4.56 MiB" },
  { name: "error-tracking", size: "645.78 KiB" },
  { name: "user-sessions", size: "11.22 MiB" },
  { name: "search-queries", size: "8.91 MiB" },
  { name: "recommendation-events", size: "14.67 MiB" },
  { name: "product-catalog-updates", size: "6.45 MiB" },
  { name: "shipping-notifications", size: "412.56 KiB" },
  { name: "support-tickets", size: "7.89 MiB" },
  { name: "chat-messages", size: "22.34 MiB" },
  { name: "api-request-logs", size: "31.56 MiB" },
];
