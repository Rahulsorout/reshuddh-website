import { useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { supabase } from "../lib/supabase";
import {
  ArrowUpRight,
  Recycle,
  BatteryCharging,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
} from "lucide-react";

const initialForm = {
  name: "",
  phone: "",
  city: "",
  battery: "",
  quantity: "",
  condition: "",
  message: "",
  website: "",
};

export default function Contact() {
  const [activeTab, setActiveTab] = useState("sell");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState(initialForm);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState("");
  const [captchaWidgetKey, setCaptchaWidgetKey] = useState(0);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (error) setError("");
  };

  const validateForm = () => {
    const name = form.name.trim();
    const phone = form.phone.trim();
    const city = form.city.trim();
    const quantity = form.quantity.trim();

    if (name.length < 2 || name.length > 100) {
      return "Please enter a valid name (2–100 characters).";
    }

    if (!/^[\p{L}\p{M}\s.'-]+$/u.test(name)) {
      return "Name can contain only letters, spaces, apostrophes, dots and hyphens.";
    }

    if (!/^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(phone)) {
      return "Please enter a valid 10-digit Indian mobile number.";
    }

    if (city.length < 2 || city.length > 100) {
      return "Please enter a valid city or location.";
    }

    if (!/^[\p{L}\p{M}\d\s,.'-]+$/u.test(city)) {
      return "Please enter a valid city or location.";
    }

    if (quantity.length < 1 || quantity.length > 100) {
      return "Please enter a valid quantity (maximum 100 characters).";
    }

    if (!form.battery) {
      return "Please select a battery category.";
    }

    if (!form.condition) {
      return "Please select a battery condition or requirement.";
    }

    if (form.message.trim().length > 2000) {
      return "Additional details cannot exceed 2000 characters.";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (form.website.trim()) return;

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    if (!captchaToken) {
      setCaptchaError("Please complete the security verification.");
      return;
    }

    setLoading(true);
    setError("");

    const enquiry = {
      enquiry_type: activeTab,
      name: form.name.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      battery_category: form.battery,
      quantity: form.quantity.trim(),
      condition: form.condition,
      message: form.message.trim() || null,
    };

    try {
      const { data: submissionData, error: submissionError } =
        await supabase.functions.invoke("submit-enquiry", {
          body: {
            enquiry,
            turnstileToken: captchaToken,
            website: form.website,
          },
        });

      if (submissionError || !submissionData?.success) {
        console.error("Enquiry submission failed:", {
          error: submissionError,
          data: submissionData,
        });

        throw new Error(
          submissionError?.message ||
            submissionData?.error ||
            "Unable to submit enquiry."
        );
      }

      const { error: notificationError } =
        await supabase.functions.invoke("notify-enquiry", {
          body: {
            enquiryId: submissionData.enquiryId,
            token: submissionData.token,
          },
        });

      if (notificationError) {
        console.error("Notification error:", notificationError);
      }

      setSubmitted(true);
      setForm(initialForm);
      setCaptchaToken("");
      setCaptchaError("");
      setCaptchaWidgetKey((key) => key + 1);
    } catch (err) {
      console.error("Enquiry submission failed:", err);

      setError(
        "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const changeTab = (tab) => {
    if (loading) return;

    setActiveTab(tab);
    setForm(initialForm);
    setSubmitted(false);
    setError("");
    setCaptchaToken("");
    setCaptchaError("");
    setCaptchaWidgetKey((key) => key + 1);
  };

  return (
    <section id="contact" className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-green-600 font-bold tracking-[3px] text-sm">
            LET'S CONNECT
          </span>

          <h2 className="text-4xl md:text-6xl font-black text-[#073B2A] mt-5">
            Let's Power
            <span className="text-green-500"> Something New.</span>
          </h2>

          <p className="text-gray-500 text-lg mt-6">
            Whether you want to sell scrap batteries or purchase
            refurbished batteries, we'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 bg-[#073B2A] rounded-[30px] p-9 md:p-11 text-white relative overflow-hidden">
            <div className="absolute w-72 h-72 bg-green-400/10 rounded-full blur-[100px] -right-20 bottom-0" />

            <div className="relative">
              <h3 className="text-3xl font-black">
                Let's Talk Business.
              </h3>

              <p className="text-green-100 mt-5 leading-relaxed">
                Connect with ReShuddh Enterprises for battery
                procurement, refurbishment and recycling
                supply opportunities.
              </p>

              <div className="space-y-9 mt-14">
                <div className="flex gap-5 items-start">
                  <MapPin className="text-lime-400 shrink-0" size={25} />
                  <div>
                    <h4 className="font-bold">Our Location</h4>
                    <p className="text-green-100 text-sm mt-2">
                      Kotputli, Rajasthan - 303108, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-5 items-start">
                  <Phone className="text-lime-400 shrink-0" size={25} />
                  <div>
                    <h4 className="font-bold">Phone</h4>
                    <p className="text-green-100 text-sm mt-2">
                      Contact details coming soon
                    </p>
                  </div>
                </div>

                <div className="flex gap-5 items-start">
                  <Mail className="text-lime-400 shrink-0" size={25} />
                  <div>
                    <h4 className="font-bold">Email</h4>
                    <p className="text-green-100 text-sm mt-2">
                      Business email coming soon
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-8 border-t border-white/15">
                <p className="text-lime-400 font-bold tracking-widest text-xs">
                  REIMBURSING YOUR POWER.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 bg-[#F8FAF7] rounded-[30px] p-7 md:p-11 border border-green-900/10">
            <div className="grid grid-cols-2 gap-3 mb-9">
              <button
                type="button"
                onClick={() => changeTab("sell")}
                disabled={loading}
                className={`p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-center gap-3 font-bold transition ${
                  activeTab === "sell"
                    ? "bg-[#073B2A] text-white"
                    : "bg-white text-gray-600 border"
                }`}
              >
                <Recycle size={23} />
                Sell Scrap Batteries
              </button>

              <button
                type="button"
                onClick={() => changeTab("buy")}
                disabled={loading}
                className={`p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-center gap-3 font-bold transition ${
                  activeTab === "buy"
                    ? "bg-[#073B2A] text-white"
                    : "bg-white text-gray-600 border"
                }`}
              >
                <BatteryCharging size={23} />
                Buy Refurbished
              </button>
            </div>

            {submitted ? (
              <div className="text-center py-16">
                <CheckCircle2
                  size={65}
                  className="text-green-600 mx-auto"
                />

                <h3 className="text-3xl font-black text-[#073B2A] mt-7">
                  Enquiry Submitted!
                </h3>

                <p className="text-gray-500 mt-4">
                  Thank you for contacting ReShuddh Enterprises.
                  Your enquiry has been successfully received.
                  Our team will get in touch with you.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm);
                    setSubmitted(false);
                    setError("");
                  }}
                  className="mt-8 bg-[#073B2A] text-white px-7 py-3 rounded-full hover:bg-green-700 transition"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="text-2xl font-black text-[#073B2A]">
                  {activeTab === "sell"
                    ? "Sell Your Scrap Batteries"
                    : "Purchase Refurbished Batteries"}
                </h3>

                <p className="text-gray-500 text-sm mt-2 mb-8">
                  Fill in your details and requirements.
                </p>

                <div
                  className="absolute opacity-0 pointer-events-none"
                  aria-hidden="true"
                >
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="text"
                    name="website"
                    value={form.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    {
                      name: "name",
                      label: "Full Name",
                      placeholder: "Your name",
                      maxLength: 100,
                    },
                    {
                      name: "phone",
                      label: "Phone Number",
                      placeholder: "10-digit mobile number",
                      maxLength: 15,
                    },
                    {
                      name: "city",
                      label: "City / Location",
                      placeholder: "Your city",
                      maxLength: 100,
                    },
                    {
                      name: "quantity",
                      label:
                        activeTab === "sell"
                          ? "Available Quantity"
                          : "Required Quantity",
                      placeholder: "e.g. 10 units / 100 kg",
                      maxLength: 100,
                    },
                  ].map((field) => (
                    <div key={field.name}>
                      <label
                        htmlFor={field.name}
                        className="text-sm font-bold text-gray-700"
                      >
                        {field.label}
                      </label>

                      <input
                        id={field.name}
                        required
                        type={field.name === "phone" ? "tel" : "text"}
                        inputMode={
                          field.name === "phone" ? "tel" : "text"
                        }
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        maxLength={field.maxLength}
                        autoComplete={
                          field.name === "phone"
                            ? "tel"
                            : field.name === "name"
                              ? "name"
                              : "off"
                        }
                        className="w-full mt-2 p-4 rounded-xl border border-gray-200 bg-white outline-none focus:border-green-500 transition"
                      />
                    </div>
                  ))}

                  <div>
                    <label
                      htmlFor="battery"
                      className="text-sm font-bold text-gray-700"
                    >
                      Battery Category
                    </label>

                    <select
                      id="battery"
                      required
                      name="battery"
                      value={form.battery}
                      onChange={handleChange}
                      className="w-full mt-2 p-4 rounded-xl border border-gray-200 bg-white outline-none focus:border-green-500"
                    >
                      <option value="">Select Battery Type</option>
                      <option>Electric Scooter</option>
                      <option>Electric Bike</option>
                      <option>Electric Car / EV</option>
                      <option>Inverter Battery</option>
                      <option>Solar Storage Battery</option>
                      <option>Other Lithium-ion Battery</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="condition"
                      className="text-sm font-bold text-gray-700"
                    >
                      {activeTab === "sell"
                        ? "Battery Condition"
                        : "Battery Requirement"}
                    </label>

                    <select
                      id="condition"
                      required
                      name="condition"
                      value={form.condition}
                      onChange={handleChange}
                      className="w-full mt-2 p-4 rounded-xl border border-gray-200 bg-white outline-none focus:border-green-500"
                    >
                      <option value="">Select Option</option>

                      {activeTab === "sell" ? (
                        <>
                          <option>Dead / Non-functional</option>
                          <option>Damaged</option>
                          <option>Used / End-of-life</option>
                          <option>Mixed Stock</option>
                          <option>Other / Not Sure</option>
                        </>
                      ) : (
                        <>
                          <option>Refurbished Battery Pack</option>
                          <option>Specific Voltage Requirement</option>
                          <option>Specific Capacity Requirement</option>
                          <option>Bulk Purchase</option>
                          <option>Other / Not Sure</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-bold text-gray-700"
                    >
                      Additional Details
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows="4"
                      maxLength={2000}
                      placeholder="Tell us more about your requirements..."
                      className="w-full mt-2 p-4 rounded-xl border border-gray-200 bg-white outline-none focus:border-green-500 resize-none"
                    />

                    <p className="text-xs text-gray-400 text-right mt-1">
                      {form.message.length}/2000
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <Turnstile
                    key={captchaWidgetKey}
                    siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
                    onSuccess={(token) => {
                      setCaptchaToken(token);
                      setCaptchaError("");
                    }}
                    onExpire={() => {
                      setCaptchaToken("");
                      setCaptchaError(
                        "Verification expired. Please verify again."
                      );
                    }}
                    onError={() => {
                      setCaptchaToken("");
                      setCaptchaError(
                        "Security verification failed. Please reload the page."
                      );
                    }}
                    options={{
                      theme: "light",
                      size: "flexible",
                    }}
                  />

                  {captchaError && (
                    <p
                      role="alert"
                      className="text-sm text-red-600 mt-2"
                    >
                      {captchaError}
                    </p>
                  )}
                </div>

                {error && (
                  <div
                    role="alert"
                    className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-8 w-full bg-[#073B2A] text-white py-5 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-green-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Submitting Enquiry..." : "Submit Enquiry"}
                  {!loading && <ArrowUpRight size={20} />}
                </button>

                <p className="text-xs text-gray-400 mt-4 text-center">
                  Your information will be used to respond to your enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}