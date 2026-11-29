import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import {
  LayoutDashboard,
  ShoppingBag,
  Recycle,
  Users,
  LogOut,
  Search,
  RefreshCw,
  Clock,
  Phone,
  MapPin,
  X,
} from "lucide-react";

const statuses = [
  "pending",
  "contacted",
  "negotiating",
  "completed",
  "rejected",
];

const formatStatus = (status) =>
  status.charAt(0).toUpperCase() + status.slice(1);

const formatPhoneForWhatsApp = (phone) => {
  const digits = phone.replace(/\D/g, "");

  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return digits;

  return digits;
};

export default function AdminDashboard() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError("Unable to load enquiries. Please refresh.");
    } else {
      setEnquiries(data || []);

      setSelected((current) => {
        if (!current) return null;
        return data?.find((item) => item.id === current.id) || null;
      });
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.replace("/admin/login");
  };

  const updateStatus = async (id, status) => {
    if (updating) return;

    setUpdating(true);
    setError("");

    const { data, error: updateError } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (updateError) {
      setError("Unable to update enquiry status.");
    } else {
      setEnquiries((current) =>
        current.map((item) => (item.id === id ? data : item))
      );

      setSelected(data);
    }

    setUpdating(false);
  };

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return enquiries.filter((item) => {
      const searchableValues = [
        item.name,
        item.phone,
        item.city,
        item.battery_category,
        item.quantity,
        item.condition,
        item.status,
        item.enquiry_type,
      ];

      const matchesSearch =
        !query ||
        searchableValues.some((value) =>
          String(value || "").toLowerCase().includes(query)
        );

      const matchesFilter =
        filter === "all" ||
        (filter === "sell" && item.enquiry_type === "sell") ||
        (filter === "buy" && item.enquiry_type === "buy") ||
        item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [enquiries, search, filter]);

  const stats = [
    {
      title: "Total Enquiries",
      value: enquiries.length,
      icon: Users,
    },
    {
      title: "Scrap Sellers",
      value: enquiries.filter((e) => e.enquiry_type === "sell").length,
      icon: Recycle,
    },
    {
      title: "Battery Buyers",
      value: enquiries.filter((e) => e.enquiry_type === "buy").length,
      icon: ShoppingBag,
    },
    {
      title: "Pending",
      value: enquiries.filter((e) => e.status === "pending").length,
      icon: Clock,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7F3]">
      <header className="bg-[#073B2A] text-white px-6 md:px-10 py-5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-lime-400 rounded-xl flex items-center justify-center">
            <LayoutDashboard className="text-[#073B2A]" size={25} />
          </div>

          <div>
            <h1 className="text-xl font-black">ReShuddh</h1>
            <p className="text-lime-400 text-[10px] tracking-[3px]">
              ADMIN DASHBOARD
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchEnquiries}
            disabled={loading}
            aria-label="Refresh enquiries"
            className="p-3 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-50"
          >
            <RefreshCw
              size={19}
              className={loading ? "animate-spin" : ""}
            />
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white/10 px-4 py-3 rounded-xl hover:bg-red-500 transition"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 md:px-8 py-10">
        <div className="mb-9">
          <h2 className="text-3xl font-black text-[#073B2A]">
            Business Overview
          </h2>

          <p className="text-gray-500 mt-2">
            Manage your battery procurement and purchase enquiries.
          </p>
        </div>

        {error && (
          <p
            role="alert"
            className="bg-red-50 text-red-700 p-4 rounded-xl mb-6"
          >
            {error}
          </p>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-white rounded-2xl p-6 border border-green-900/10 shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <p className="text-gray-500 text-sm font-semibold">
                    {stat.title}
                  </p>

                  <Icon size={23} className="text-green-600" />
                </div>

                <h3 className="text-4xl font-black text-[#073B2A] mt-5">
                  {stat.value}
                </h3>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl border border-green-900/10 overflow-hidden">
          <div className="p-6 md:p-8 border-b flex flex-col lg:flex-row justify-between gap-5">
            <div>
              <h3 className="text-2xl font-black text-[#073B2A]">
                Customer Enquiries
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                View and manage incoming business enquiries.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search enquiries..."
                  className="pl-11 pr-4 py-3 border rounded-xl outline-none focus:border-green-600 w-full"
                />
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border rounded-xl px-4 py-3 outline-none focus:border-green-600"
              >
                <option value="all">All Enquiries</option>
                <option value="sell">Scrap Sellers</option>
                <option value="buy">Battery Buyers</option>

                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {formatStatus(status)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[850px]">
              <thead className="bg-[#F8FAF7] text-gray-500 text-xs uppercase">
                <tr>
                  <th className="px-6 py-5">Customer</th>
                  <th className="px-6 py-5">Enquiry Type</th>
                  <th className="px-6 py-5">Battery</th>
                  <th className="px-6 py-5">Quantity</th>
                  <th className="px-6 py-5">Status</th>
                  <th className="px-6 py-5">Date</th>
                  <th className="px-6 py-5">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {loading ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center py-12 text-gray-500"
                    >
                      Loading enquiries...
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center py-12 text-gray-500"
                    >
                      No enquiries found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-green-50/50 transition"
                    >
                      <td className="px-6 py-5">
                        <p className="font-bold text-[#073B2A]">
                          {item.name}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {item.city}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`text-xs font-bold px-3 py-2 rounded-full ${
                            item.enquiry_type === "sell"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {item.enquiry_type === "sell" ? "SELLER" : "BUYER"}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm">
                        {item.battery_category}
                      </td>

                      <td className="px-6 py-5 text-sm">
                        {item.quantity}
                      </td>

                      <td className="px-6 py-5">
                        <span className="text-xs font-bold capitalize text-gray-700">
                          {item.status}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500">
                        {new Date(item.created_at).toLocaleDateString("en-IN")}
                      </td>

                      <td className="px-6 py-5">
                        <button
                          onClick={() => setSelected(item)}
                          className="text-green-700 font-bold text-sm hover:underline"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="p-5 border-t text-sm text-gray-500">
            Showing {filtered.length} of {enquiries.length} enquiries
          </div>
        </div>
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget && !updating) {
              setSelected(null);
            }
          }}
        >
          <div className="bg-white rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-7 md:p-9">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black text-[#073B2A]">
                Enquiry Details
              </h3>

              <button
                onClick={() => setSelected(null)}
                disabled={updating}
                aria-label="Close details"
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-5">
              {[
                ["Customer", selected.name],
                ["Phone", selected.phone],
                ["Location", selected.city],
                [
                  "Enquiry",
                  selected.enquiry_type === "sell"
                    ? "Scrap Battery Seller"
                    : "Refurbished Battery Buyer",
                ],
                ["Battery", selected.battery_category],
                ["Quantity", selected.quantity],
                ["Condition / Requirement", selected.condition],
                ["Message", selected.message || "No additional message"],
                [
                  "Received",
                  new Date(selected.created_at).toLocaleString("en-IN"),
                ],
              ].map(([label, value]) => (
                <div key={label} className="border-b pb-4">
                  <p className="text-xs font-bold text-gray-400 uppercase">
                    {label}
                  </p>

                  <p className="text-gray-800 font-semibold mt-2 break-words">
                    {value}
                  </p>
                </div>
              ))}

              <div>
                <label className="text-sm font-bold text-gray-700">
                  Update Enquiry Status
                </label>

                <select
                  disabled={updating}
                  value={selected.status}
                  onChange={(e) =>
                    updateStatus(selected.id, e.target.value)
                  }
                  className="w-full mt-3 border rounded-xl p-4 outline-none focus:border-green-600 disabled:opacity-50"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {formatStatus(status)}
                    </option>
                  ))}
                </select>
              </div>

              <a
                href={`tel:${selected.phone}`}
                className="w-full bg-[#073B2A] text-white rounded-xl py-4 flex items-center justify-center gap-3 font-bold hover:bg-green-700 transition"
              >
                <Phone size={19} />
                Call Customer
              </a>

              <a
                href={`https://wa.me/${formatPhoneForWhatsApp(selected.phone)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-green-600 text-white rounded-xl py-4 flex items-center justify-center gap-3 font-bold hover:bg-green-700 transition"
              >
                <MapPin size={19} />
                Contact on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}