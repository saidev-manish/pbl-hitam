import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Package, CheckCircle, Clock, Truck, MapPin, Smartphone, Laptop, Watch, Headphones, Tablet, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getOrderByReferenceId, subscribeOrderByReferenceId, type OrderRow } from "@/lib/orders";

interface OrderStatusProps {
  referenceId: string;
}

type ProductItem = {
  name: string;
  quantity: number;
  price: number;
  icon: LucideIcon;
  imageUrl: string | null;
  deviceType: string;
  ram: string;
  storage: string;
  ssd: string;
  graphics: string;
  processor: string;
  specsNote: string;
};

type OrderData = {
  status: string;
  statusColor: string;
  icon: typeof Clock;
  orderDate: string;
  deliveryDate: string;
  customerEmail: string;
  paymentStatus: string;
  returnEligible: string;
  shippingAddress: string;
  products: ProductItem[];
};

const FALLBACK_ORDER: OrderData = {
  status: "Processing",
  statusColor: "bg-yellow-500",
  icon: Clock,
  orderDate: "N/A",
  deliveryDate: "N/A",
  customerEmail: "N/A",
  paymentStatus: "N/A",
  returnEligible: "N/A",
  shippingAddress: "N/A",
  products: [
    {
      name: "Product Item",
      quantity: 1,
      price: 0,
      icon: Package,
      imageUrl: null,
      deviceType: "N/A",
      ram: "N/A",
      storage: "N/A",
      ssd: "N/A",
      graphics: "N/A",
      processor: "N/A",
      specsNote: "N/A",
    },
  ],
};

const readValue = (row: Partial<OrderRow>, keys: Array<keyof OrderRow>) => {
  for (const key of keys) {
    if (row[key] !== undefined && row[key] !== null && String(row[key]).trim() !== "") {
      return String(row[key]);
    }
  }
  return "";
};

const parseMoney = (value: string) => {
  const parsed = Number.parseFloat(value.replace(/[^\d.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};

const isMeaningfulSpec = (value: string | null | undefined) => {
  const normalized = (value ?? "").trim().toLowerCase();
  return normalized !== "" && normalized !== "n/a";
};

const formatInr = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const fallbackProductPrice = (productName: string) => {
  const normalized = productName.toLowerCase();

  if (normalized.includes("iphone 14")) return 79999;
  if (normalized.includes("oneplus 11")) return 56999;
  if (normalized.includes("samsung galaxy s23")) return 74999;
  if (normalized.includes("ipad air")) return 59999;
  if (normalized.includes("apple watch series 9")) return 41999;
  if (normalized.includes("sony wh-1000xm5")) return 29999;
  if (normalized.includes("dell inspiron laptop")) return 65999;
  if (normalized.includes("hp pavilion laptop")) return 62999;

  return 9999;
};

const productIcon = (productName: string): LucideIcon => {
  const normalized = productName.toLowerCase();

  if (normalized.includes("iphone") || normalized.includes("oneplus") || normalized.includes("galaxy") || normalized.includes("phone")) {
    return Smartphone;
  }
  if (normalized.includes("laptop") || normalized.includes("macbook") || normalized.includes("notebook")) {
    return Laptop;
  }
  if (normalized.includes("watch")) {
    return Watch;
  }
  if (normalized.includes("headphone") || normalized.includes("earbuds") || normalized.includes("airpods")) {
    return Headphones;
  }
  if (normalized.includes("ipad") || normalized.includes("tablet")) {
    return Tablet;
  }

  return Package;
};

const statusPresentation = (rawStatus: string) => {
  const normalized = rawStatus.toLowerCase();
  if (normalized.includes("deliver")) {
    return { label: "Delivered", color: "bg-green-500", icon: CheckCircle };
  }
  if (normalized.includes("transit") || normalized.includes("ship")) {
    return { label: "In Transit", color: "bg-blue-500", icon: Truck };
  }
  return { label: "Processing", color: "bg-yellow-500", icon: Clock };
};

const mapRowToOrderData = (row: Partial<OrderRow>): OrderData => {
  const rawStatus = readValue(row, ["Delivery_Status"]);
  const status = statusPresentation(rawStatus || "processing");
  const orderDate = readValue(row, ["Order_Date"]) || "N/A";
  const deliveryDate = readValue(row, ["Estimated_Delivery_Date"]) || "N/A";
  const productName = readValue(row, ["Product_Name"]) || "Product Item";
  const customerEmail = readValue(row, ["Customer_Email"]);
  const paymentStatus = readValue(row, ["Payment_Status"]);
  const returnEligible = readValue(row, ["Return_Eligible"]);
  const shippingAddress = readValue(row, ["Shipping_Address"]);
  const productImageUrl = readValue(row, ["Product_Image_URL"]);
  const quantityRaw = readValue(row, ["Quantity"]);
  const quantity = Number.parseInt(quantityRaw || "1", 10);
  const amountRaw = readValue(row, ["amount"]);
  const amountFromData = parseMoney(amountRaw);
  const amount = amountFromData > 0 ? amountFromData : fallbackProductPrice(productName);
  const deviceType = readValue(row, ["Device_Type"]) || "N/A";
  const ram = readValue(row, ["RAM"]) || "N/A";
  const storage = readValue(row, ["Storage"]) || "N/A";
  const ssd = readValue(row, ["SSD"]) || "N/A";
  const graphics = readValue(row, ["Graphics"]) || "N/A";
  const processor = readValue(row, ["Processor"]) || "N/A";
  const specsNote = readValue(row, ["Specs_Note"]) || "N/A";

  return {
    status: status.label,
    statusColor: status.color,
    icon: status.icon,
    orderDate,
    deliveryDate,
    customerEmail: customerEmail || "N/A",
    paymentStatus: paymentStatus || "N/A",
    returnEligible: returnEligible || "N/A",
    shippingAddress: shippingAddress || "N/A",
    products: [
      {
        name: productName,
        quantity: Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
        price: amount,
        icon: productIcon(productName),
        imageUrl: productImageUrl || null,
        deviceType,
        ram,
        storage,
        ssd,
        graphics,
        processor,
        specsNote,
      },
    ],
  };
};

export function OrderStatus({ referenceId }: OrderStatusProps) {
  const [orderData, setOrderData] = useState<OrderData>(FALLBACK_ORDER);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let unsubscribeRealtime = () => undefined;

    const fetchOrderData = async () => {
      setIsLoading(true);

      const data = await getOrderByReferenceId(referenceId);
      if (cancelled) return;

      if (!data) {
        setOrderData(FALLBACK_ORDER);
      } else {
        setOrderData(mapRowToOrderData(data));
      }

      setIsLoading(false);

      unsubscribeRealtime = subscribeOrderByReferenceId(referenceId, (liveOrder) => {
        if (cancelled || !liveOrder) return;
        setOrderData(mapRowToOrderData(liveOrder));
        setIsLoading(false);
      });
    };

    void fetchOrderData();

    return () => {
      cancelled = true;
      unsubscribeRealtime();
    };
  }, [referenceId]);

  const totalAmount = useMemo(
    () =>
      orderData.products
        .reduce((sum, product) => sum + product.price * product.quantity, 0),
    [orderData.products]
  );

  const StatusIcon = orderData.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto mb-6"
    >
      <Card className="border-border shadow-card">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                Order Status
              </CardTitle>
              <CardDescription className="mt-1">
                Reference ID: <span className="font-mono font-semibold">{referenceId}</span>
              </CardDescription>
            </div>
            <Badge className={`${orderData.statusColor} text-white border-none`}>
              <StatusIcon className="w-3 h-3 mr-1" />
              {orderData.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Order Timeline */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Order Date</p>
              <p className="text-sm font-semibold">{isLoading ? "Loading..." : orderData.orderDate}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                {orderData.status === "Delivered" ? "Delivered On" : "Expected Delivery"}
              </p>
              <p className="text-sm font-semibold">{isLoading ? "Loading..." : orderData.deliveryDate}</p>
            </div>
          </div>

          <Separator />

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Items in this order
            </h3>
            <div className="space-y-3">
              {orderData.products.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg border border-border"
                >
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-20 h-20 rounded-xl object-cover bg-muted border border-border shrink-0"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-xl bg-muted flex items-center justify-center border border-border shrink-0">
                      <product.icon className="w-10 h-10 text-primary" />
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-sm">{product.name}</p>
                    <p className="text-xs text-muted-foreground">Quantity: {product.quantity}</p>
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      {[
                        ["Device", product.deviceType],
                        ["RAM", product.ram],
                        ["Storage", product.storage],
                        ["SSD", product.ssd],
                        ["Graphics", product.graphics],
                        ["Processor", product.processor],
                      ]
                        .filter(([, value]) => isMeaningfulSpec(value))
                        .map(([label, value]) => (
                          <p key={label}>{label}: {value}</p>
                        ))}
                    </div>
                    {isMeaningfulSpec(product.specsNote) && (
                      <p className="mt-2 text-[11px] text-muted-foreground">Note: {product.specsNote}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">{formatInr(product.price)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Total */}
          <Separator />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="p-3 bg-muted/30 rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-1">Customer Email</p>
              <p className="font-medium break-all">{isLoading ? "Loading..." : orderData.customerEmail}</p>
            </div>
            <div className="p-3 bg-muted/30 rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-1">Payment Status</p>
              <p className="font-medium">{isLoading ? "Loading..." : orderData.paymentStatus}</p>
            </div>
            <div className="p-3 bg-muted/30 rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-1">Return Eligible</p>
              <p className="font-medium">{isLoading ? "Loading..." : orderData.returnEligible}</p>
            </div>
            <div className="p-3 bg-muted/30 rounded-lg border border-border">
              <p className="text-xs text-muted-foreground mb-1">Shipping Address</p>
              <p className="font-medium">{isLoading ? "Loading..." : orderData.shippingAddress}</p>
            </div>
          </div>

          <Separator />
          <div className="flex justify-between items-center pt-2">
            <p className="font-semibold">Total Amount</p>
            <p className="text-lg font-bold text-primary">
              {formatInr(totalAmount)}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
