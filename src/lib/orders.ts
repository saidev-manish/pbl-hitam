export type Unsubscribe = () => void;

const LOCAL_DATASET_FILES = [
  "Mock_Ecommerce_Order_Dataset_with_images.json",
  "Mock_Ecommerce_Order_Dataset.json",
];
const LOCAL_DATASET_URLS = LOCAL_DATASET_FILES.flatMap((fileName) => [
  `${import.meta.env.BASE_URL ?? "/"}${fileName}`,
  `/${fileName}`,
  fileName,
]);

export type OrderRow = {
  Order_ID: string | null;
  Customer_Email: string | null;
  Product_Name: string | null;
  Product_Image_URL: string | null;
  Device_Type: string | null;
  RAM: string | null;
  Storage: string | null;
  SSD: string | null;
  Graphics: string | null;
  Processor: string | null;
  Specs_Note: string | null;
  Order_Date: string | null;
  Delivery_Status: string | null;
  Payment_Status: string | null;
  Return_Eligible: string | null;
  Shipping_Address: string | null;
  Estimated_Delivery_Date: string | null;
  Quantity: number | null;
  amount: string | null;
};

const normalize = (value: string | null | undefined) => (value ?? "").trim().toLowerCase();

type UnknownRecord = Record<string, unknown>;

const readText = (row: UnknownRecord, keys: string[]) => {
  for (const key of keys) {
    const value = row[key];
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      return String(value).trim();
    }
  }
  return null;
};

const readInteger = (row: UnknownRecord, keys: string[]) => {
  const value = readText(row, keys);
  if (!value) return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : null;
};

const paymentStatusWithCod = (orderId: string | null, currentStatus: string | null) => {
  if (!orderId) return currentStatus ?? "COD";

  let hash = 0;
  for (let index = 0; index < orderId.length; index += 1) {
    hash = (hash * 31 + orderId.charCodeAt(index)) >>> 0;
  }

  return hash % 2 === 0 ? "COD" : currentStatus ?? "COD";
};

const hasSpecFields = (row: OrderRow) =>
  Boolean(
    row.Device_Type ||
    row.RAM ||
    row.Storage ||
    row.SSD ||
    row.Graphics ||
    row.Processor ||
    row.Specs_Note,
  );

const getDatasetScore = (orders: OrderRow[]) => {
  const withSpecs = orders.filter(hasSpecFields).length;
  return withSpecs * 1000 + orders.length;
};

const fetchSpecRichOrders = async (): Promise<OrderRow[]> => {
  const fileName = "Mock_Ecommerce_Order_Dataset_with_images.json";
  const urls = [
    `${import.meta.env.BASE_URL ?? "/"}${fileName}`,
    `/${fileName}`,
    fileName,
  ];

  for (const url of urls) {
    try {
      const response = await fetch(`${url}?t=${Date.now()}`, { cache: "no-store" });
      if (!response.ok) continue;

      const payload = (await response.json()) as unknown;
      const rows = parseOrdersPayload(payload).filter((item) => Boolean(item.Order_ID));
      if (rows.length > 0) return rows;
    } catch {
      continue;
    }
  }

  return [];
};

const toOrderRow = (row: UnknownRecord, fallbackOrderId?: string): OrderRow => {
  const orderId =
    readText(row, ["Order_ID", "order_id", "reference_id", "Reference_ID", "track_id", "tracking_id"]) ?? fallbackOrderId ?? null;
  const status = readText(row, ["Payment_Status", "payment_status"]);
  const productName = readText(row, ["Product_Name", "product_name", "Customer_Product_Name"]);

  return {
    Order_ID: orderId,
    Customer_Email: readText(row, ["Customer_Email", "customer_email", "email"]),
    Product_Name: productName,
    Product_Image_URL: readText(row, ["Product_Image_URL", "product_image_url", "image_url"]),
    Device_Type: readText(row, ["Device_Type", "device_type"]),
    RAM: readText(row, ["RAM", "ram"]),
    Storage: readText(row, ["Storage", "storage"]),
    SSD: readText(row, ["SSD", "ssd"]),
    Graphics: readText(row, ["Graphics", "graphics", "GPU", "gpu"]),
    Processor: readText(row, ["Processor", "processor", "CPU", "cpu"]),
    Specs_Note: readText(row, ["Specs_Note", "specs_note"]),
    Order_Date: readText(row, ["Order_Date", "order_date"]),
    Delivery_Status: readText(row, ["Delivery_Status", "delivery_status", "order_status"]),
    Payment_Status: paymentStatusWithCod(orderId, status),
    Return_Eligible: readText(row, ["Return_Eligible", "return_eligible"]),
    Shipping_Address: readText(row, ["Shipping_Address", "shipping_address"]),
    Estimated_Delivery_Date: readText(row, ["Estimated_Delivery_Date", "estimated_delivery_date", "delivery_date"]),
    Quantity: readInteger(row, ["Quantity", "quantity", "qty"]),
    amount: readText(row, ["amount", "Amount", "Payment_Amount", "price"]),
  };
};

const parseOrdersPayload = (payload: unknown): OrderRow[] => {
  if (!payload || typeof payload !== "object") return [];

  if (Array.isArray(payload)) {
    return payload
      .filter((item): item is UnknownRecord => Boolean(item) && typeof item === "object")
      .map((item) => toOrderRow(item));
  }

  const objectPayload = payload as Record<string, unknown>;

  if (Array.isArray(objectPayload.data)) {
    return objectPayload.data
      .filter((item): item is UnknownRecord => Boolean(item) && typeof item === "object")
      .map((item) => toOrderRow(item));
  }

  return Object.entries(objectPayload)
    .filter(([, value]) => Boolean(value) && typeof value === "object")
    .map(([key, value]) => toOrderRow(value as UnknownRecord, key));
};

let cachedOrders: OrderRow[] | null = null;

const fetchLocalOrders = async (forceRefresh = false): Promise<OrderRow[]> => {
  if (cachedOrders && !forceRefresh) return cachedOrders;

  let bestCandidate: OrderRow[] = [];
  let bestScore = -1;

  for (const url of LOCAL_DATASET_URLS) {
    try {
      const response = await fetch(`${url}?t=${Date.now()}`, { cache: "no-store" });
      if (!response.ok) continue;

      const payload = (await response.json()) as unknown;
      const parsedOrders = parseOrdersPayload(payload).filter((item) => Boolean(item.Order_ID));
      if (parsedOrders.length === 0) continue;

      const score = getDatasetScore(parsedOrders);
      if (score > bestScore) {
        bestCandidate = parsedOrders;
        bestScore = score;
      }
    } catch {
      continue;
    }
  }

  cachedOrders = bestCandidate;
  return cachedOrders;
};

const findOrderByReferenceId = (orders: OrderRow[], referenceId: string) =>
  orders.find((row) => matchesReferenceId(row, referenceId)) ?? null;

export function subscribeOrderByReferenceId(
  referenceId: string,
  onChange: (order: OrderRow | null) => void,
): Unsubscribe {
  const normalizedReferenceId = referenceId.trim();
  if (!normalizedReferenceId) {
    onChange(null);
    return () => undefined;
  }

  let active = true;

  const poll = async () => {
    try {
      const orders = await fetchLocalOrders(true);
      if (!active) return;

      cachedOrders = orders;
      onChange(findOrderByReferenceId(orders, normalizedReferenceId));
    } catch {
      if (active) onChange(null);
    }
  };

  const timerId = window.setInterval(() => {
    void poll();
  }, 5000);

  void poll();

  return () => {
    active = false;
    window.clearInterval(timerId);
  };
}

export const matchesReferenceId = (row: Partial<OrderRow>, referenceId: string) =>
  normalize(row.Order_ID) === normalize(referenceId);

export async function getOrderByReferenceId(referenceId: string): Promise<OrderRow | null> {
  const normalizedReferenceId = referenceId.trim();
  if (!normalizedReferenceId) return null;

  const orders = await fetchLocalOrders(true);
  const matched = findOrderByReferenceId(orders, normalizedReferenceId);
  if (!matched) return null;

  if (hasSpecFields(matched)) {
    return matched;
  }

  const specRichOrders = await fetchSpecRichOrders();
  const specRichMatch = findOrderByReferenceId(specRichOrders, normalizedReferenceId);
  return specRichMatch ?? matched;
}

export async function getOrderByCustomerEmail(email: string): Promise<OrderRow | null> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) return null;

  const orders = await fetchLocalOrders(true);
  return orders.find((row) => normalize(row.Customer_Email) === normalizedEmail) ?? null;
}

export async function validateOrderIdentity(referenceId: string, email: string): Promise<boolean> {
  const normalizedReferenceId = referenceId.trim();
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedReferenceId || !normalizedEmail) return false;

  const orders = await fetchLocalOrders(true);
  const matched = findOrderByReferenceId(orders, normalizedReferenceId);
  if (!matched) return false;
  return normalize(matched.Customer_Email) === normalize(normalizedEmail);
}

export async function getReferenceSuggestions() {
  const data = await fetchLocalOrders(true);

  const referenceIds: string[] = [];
  const emails: string[] = [];

  for (const row of data) {
    const orderId = (row.Order_ID ?? "").trim();
    const customerEmail = (row.Customer_Email ?? "").trim();

    if (orderId && !referenceIds.includes(orderId)) {
      referenceIds.push(orderId);
    }

    if (customerEmail && !emails.includes(customerEmail)) {
      emails.push(customerEmail);
    }

    if (referenceIds.length >= 5 && emails.length >= 3) break;
  }

  return {
    referenceIds: referenceIds.slice(0, 5),
    emails: emails.slice(0, 3),
  };
}
