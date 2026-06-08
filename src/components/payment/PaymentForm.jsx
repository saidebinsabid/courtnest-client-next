"use client";

import React, { useState } from "react";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";
import useAuth from "@/hooks/useAuth";
import Loading from "@/components/ui/Loading";
import { useGetApprovedBookingByIdQuery } from "@/redux/api/bookingsApi";
import { useApplyCouponMutation } from "@/redux/api/couponsApi";
import {
  useCreatePaymentIntentMutation,
  useRecordPaymentMutation,
} from "@/redux/api/paymentsApi";
import { HiOutlineMail } from "react-icons/hi";
import {
  MdSportsTennis,
  MdAccessTime,
  MdDateRange,
  MdAttachMoney,
} from "react-icons/md";

const PaymentForm = () => {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const stripe = useStripe();
  const elements = useElements();

  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [couponApplied, setCouponApplied] = useState(false);

  const { data: booking = {}, isLoading } = useGetApprovedBookingByIdQuery(id, {
    skip: !id,
  });
  const [applyCoupon] = useApplyCouponMutation();
  const [createPaymentIntent] = useCreatePaymentIntentMutation();
  const [recordPayment] = useRecordPaymentMutation();

  if (isLoading || !booking?._id) return <Loading />;

  const baseAmount = parseFloat(booking.totalPrice);
  const finalAmount = Math.max(0, baseAmount - discount).toFixed(2);

  const handleApplyCoupon = async () => {
    if (isApplying || couponApplied) return;
    setCouponError("");
    setIsApplying(true);

    if (!couponCode.trim()) {
      setCouponError("Please enter a coupon code.");
      setIsApplying(false);
      return;
    }

    if (baseAmount < 1) {
      setCouponError("Invalid booking amount.");
      setIsApplying(false);
      return;
    }

    try {
      const data = await applyCoupon({
        code: couponCode.trim(),
        bookingAmount: baseAmount,
      }).unwrap();

      if (data.valid) {
        if (baseAmount < data.minAmount) {
          setCouponError(
            `Minimum amount for this coupon is $${data.minAmount}.`
          );
          setDiscount(0);
          setIsApplying(false);
          return;
        }

        setDiscount(data.discountAmount);
        setCouponError("");
        setCouponApplied(true);
        Swal.fire(
          "Coupon Applied",
          `You got $${data.discountAmount} off!`,
          "success"
        );
      } else {
        setDiscount(0);
        setCouponError(data.message || "Invalid or expired coupon.");
      }
    } catch (err) {
      setCouponError(err?.data?.message || "Failed to apply coupon. Try again.");
    }

    setIsApplying(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements || processing) return;

    setProcessing(true);
    setCouponError("");

    const card = elements.getElement(CardElement);
    if (!card) {
      setProcessing(false);
      return;
    }

    try {
      const { error: cardError } = await stripe.createPaymentMethod({
        type: "card",
        card,
      });

      if (cardError) {
        setCouponError(cardError.message);
        setProcessing(false);
        return;
      }

      // The server computes the real amount from the booking + a server-side
      // coupon check. We only tell it which booking and which coupon to apply.
      const { clientSecret } = await createPaymentIntent({
        bookingId: booking._id,
        couponCode: couponApplied ? couponCode.trim() : undefined,
      }).unwrap();

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
          billing_details: {
            name: user.displayName,
            email: user.email,
          },
        },
      });

      if (result.error) {
        setCouponError(result.error.message);
      } else if (result.paymentIntent.status === "succeeded") {
        const transactionId = result.paymentIntent.id;

        // Confirmation is verified server-side against Stripe (and by the
        // webhook). We only need to hand over the transaction id.
        await recordPayment({ transactionId }).unwrap();

        await Swal.fire({
          icon: "success",
          title: "Payment Successful!",
          html: `<strong>Transaction ID:</strong> <code>${transactionId}</code>`,
          confirmButtonText: "Go to Confirmed Bookings",
        });

        router.push("/dashboard/member/confirmed-booking");
      }
    } catch (err) {
      console.error("Payment Error:", err);
      setCouponError("Something went wrong. Try again.");
    }

    setProcessing(false);
  };

  const fieldLabel = "flex items-center gap-2 mb-1.5 text-zinc-400 text-sm font-medium";
  const readonlyField = "input input-bordered w-full !bg-[#0a0a0c] text-zinc-200 cursor-default";

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-10">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 text-white">
        Secure <span className="text-[#a3e635] font-poppins">Payment</span>
      </h2>

      <div className="rounded-2xl p-7 sm:p-8 space-y-6 border border-white/10 bg-gradient-to-br from-[#16161a] via-[#101013] to-[#0a0a0c] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.7)]">
        {/* Coupon */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <input
            type="text"
            placeholder="Enter coupon code"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            disabled={couponApplied}
            className="input input-bordered w-full sm:flex-1"
          />
          {!couponApplied && (
            <button
              onClick={handleApplyCoupon}
              type="button"
              disabled={isApplying}
              className="btn btn-primary shrink-0"
            >
              {isApplying ? "Applying…" : "Apply"}
            </button>
          )}
        </div>
        {couponError && (
          <p className="text-red-400 text-sm font-medium">{couponError}</p>
        )}

        <div className="border-t border-white/10" />

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={fieldLabel}><HiOutlineMail className="text-base text-[#a3e635]" /> Email</label>
              <input className={readonlyField} value={user?.email || ""} readOnly />
            </div>
            <div>
              <label className={fieldLabel}><MdSportsTennis className="text-base text-[#a3e635]" /> Court Type</label>
              <input className={readonlyField} value={booking.courtType || ""} readOnly />
            </div>
            <div>
              <label className={fieldLabel}><MdAccessTime className="text-base text-[#a3e635]" /> Selected Slots</label>
              <input className={readonlyField} value={booking.slots?.join(", ") || ""} readOnly />
            </div>
            <div>
              <label className={fieldLabel}><MdDateRange className="text-base text-[#a3e635]" /> Booking Date</label>
              <input className={readonlyField} value={booking.date || ""} readOnly />
            </div>
            <div className="md:col-span-2">
              <label className={fieldLabel}><MdAttachMoney className="text-base text-[#a3e635]" /> Total Payable Amount</label>
              <input
                className="input input-bordered w-full !bg-[#0a0a0c] font-bold text-[#a3e635] text-lg cursor-default"
                value={`$${finalAmount}`}
                readOnly
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-2 text-zinc-300 text-sm">Card Details</label>
            <div className="p-4 rounded-xl bg-[#0a0a0c] border border-white/10 focus-within:border-[#a3e635] transition-colors">
              <CardElement
                options={{
                  style: {
                    base: {
                      fontSize: "16px",
                      color: "#e7e7ea",
                      "::placeholder": { color: "#71717a" },
                      iconColor: "#a3e635",
                    },
                    invalid: { color: "#f87171" },
                  },
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!stripe || processing}
            className="btn btn-primary btn-block btn-lg mt-2"
          >
            {processing ? "Processing…" : `Pay $${finalAmount}`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentForm;
