const FLUTTERWAVE_SECRET_KEY = process.env.FLUTTERWAVE_SECRET_KEY || "";
const FLUTTERWAVE_BASE_URL = "https://api.flutterwave.com/v3";

export interface FlutterwavePaymentParams {
  txRef: string;
  amount: number;
  currency?: string;
  redirectUrl: string;
  customerEmail: string;
  customerName: string;
  customerPhone: string;
  title?: string;
  description?: string;
}

export interface FlutterwavePaymentResponse {
  status: string;
  message: string;
  data: {
    link: string;
  };
}

/**
 * Initialize a Flutterwave payment and return a hosted payment link.
 * In production, this calls the Flutterwave API.
 * For now, it returns a mock redirect URL.
 */
export async function initializePayment(
  params: FlutterwavePaymentParams
): Promise<{ paymentUrl: string; txRef: string }> {
  const {
    txRef,
    amount,
    currency = "USD",
    redirectUrl,
    customerEmail,
    customerName,
    customerPhone,
    title = "La Triangle Booking",
    description = "Booking payment",
  } = params;

  // If we have real keys, call Flutterwave API
  if (FLUTTERWAVE_SECRET_KEY && FLUTTERWAVE_SECRET_KEY !== "test") {
    try {
      const response = await fetch(`${FLUTTERWAVE_BASE_URL}/payments`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${FLUTTERWAVE_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tx_ref: txRef,
          amount,
          currency,
          redirect_url: redirectUrl,
          customer: {
            email: customerEmail || "guest@latriangle.com",
            name: customerName,
            phonenumber: customerPhone,
          },
          customizations: {
            title,
            description,
          },
        }),
      });

      const data: FlutterwavePaymentResponse = await response.json();

      if (data.status === "success") {
        return { paymentUrl: data.data.link, txRef };
      }

      throw new Error(data.message || "Failed to initialize payment");
    } catch (error) {
      console.error("Flutterwave payment initialization error:", error);
      throw error;
    }
  }

  // Mock payment URL for development
  const mockPaymentUrl = `/api/payments/mock-callback?tx_ref=${txRef}&status=successful&transaction_id=mock_${Date.now()}`;
  return { paymentUrl: mockPaymentUrl, txRef };
}

/**
 * Verify a Flutterwave transaction by its ID.
 */
export async function verifyTransaction(
  transactionId: string
): Promise<{
  status: string;
  amount: number;
  currency: string;
  txRef: string;
  flutterwaveRef: string;
}> {
  // If we have real keys, verify with Flutterwave API
  if (FLUTTERWAVE_SECRET_KEY && FLUTTERWAVE_SECRET_KEY !== "test") {
    try {
      const response = await fetch(
        `${FLUTTERWAVE_BASE_URL}/transactions/${transactionId}/verify`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${FLUTTERWAVE_SECRET_KEY}`,
          },
        }
      );

      const data = await response.json();

      if (data.status === "success" && data.data.status === "successful") {
        return {
          status: "successful",
          amount: data.data.amount,
          currency: data.data.currency,
          txRef: data.data.tx_ref,
          flutterwaveRef: data.data.flw_ref,
        };
      }

      return {
        status: data.data?.status || "failed",
        amount: data.data?.amount || 0,
        currency: data.data?.currency || "USD",
        txRef: data.data?.tx_ref || "",
        flutterwaveRef: data.data?.flw_ref || "",
      };
    } catch (error) {
      console.error("Flutterwave verification error:", error);
      throw error;
    }
  }

  // Mock verification for development
  return {
    status: "successful",
    amount: 0,
    currency: "USD",
    txRef: `mock_tx_${transactionId}`,
    flutterwaveRef: `mock_flw_${transactionId}`,
  };
}

/**
 * Generate a unique transaction reference.
 */
export function generateTxRef(bookingId: string): string {
  return `LT-${bookingId}-${Date.now()}`;
}
