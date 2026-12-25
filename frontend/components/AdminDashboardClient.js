"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Briefcase,
  Check,
  Cookie,
  Copy,
  Database,
  Download,
  Eye,
  EyeOff,
  FileCheck2,
  LayoutGrid,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Monitor,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { useToast } from "./ToastContext";

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "cookies", label: "Cookies & Geo", icon: Cookie },
  { id: "contacts", label: "Contacts", icon: Mail },
  { id: "inquiries", label: "Inquiries", icon: Briefcase },
  { id: "leads", label: "Verified Leads", icon: FileCheck2 },
  { id: "events", label: "Audit Events", icon: ShieldAlert },
];

const COLLECTION_TABS = TABS.filter((t) => t.id !== "overview");

function formatDate(iso) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });
  } catch {
    return String(iso);
  }
}

function formatLocation(loc) {
  if (!loc) return "Unknown";
  const parts = [loc.city, loc.region, loc.country].filter(Boolean);
  if (parts.length > 0) return parts.join(", ");
  if (loc.timezone) return `TZ: ${loc.timezone}`;
  return loc.source === "local_network" ? "Localhost / LAN" : "Unknown";
}

function StatusPill({ value }) {
  const val = String(value || "INFO").toUpperCase();
  let cls = "bg-[#050505] border-zinc-700 text-zinc-300";
  if (["SUCCESS", "VERIFIED", "ACCEPT_ALL", "REVIEWED"].includes(val)) {
    cls = "bg-white text-[#050505] border-white font-semibold";
  } else if (["BLOCKED", "FAILURE"].includes(val)) {
    cls = "bg-[#1c1012] border-zinc-500 text-white";
  }
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-[2px] border text-[10px] font-terminal uppercase tracking-wider whitespace-nowrap ${cls}`}>
      {val}
    </span>
  );
}

function FieldItem({ label, value, mono = false }) {
  return (
    <div className="p-2.5 rounded-[2px] bg-[#050505] border border-zinc-800/90">
      <div className="text-[10px] font-terminal uppercase tracking-wider text-zinc-500 mb-0.5">
        {label}
      </div>
      <div className={`text-xs text-zinc-100 break-words ${mono ? "font-terminal" : "font-sans"}`}>
        {value === null || value === undefined || value === "" ? "—" : String(value)}
      </div>
    </div>
  );
}

export default function AdminDashboardClient() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [user, setUser] = useState(null);
  const [dbName, setDbName] = useState("chinmaya_portfolio");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState("");
  const [counts, setCounts] = useState({
    cookies: 0,
    contacts: 0,
    inquiries: 0,
    leads: 0,
    events: 0,
  });
  const [records, setRecords] = useState({
    cookies: [],
    contacts: [],
    inquiries: [],
    leads: [],
    events: [],
  });
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState(null); // { collection, row }
  const [copiedId, setCopiedId] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const { toast } = useToast();

  const fetchAllData = useCallback(async () => {
    setLoadingData(true);
    setDataError("");
    try {
      const res = await fetch("/api/admin/data", { cache: "no-store" });
      if (res.status === 401) {
        setUser(null);
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.success) {
        const msg = json.error || "Unable to load database records.";
        setDataError(msg);
        toast.error(msg, "Database Error");
        return;
      }
      setUser(json.user || null);
      if (json.dbName) setDbName(json.dbName);
      setCounts(json.counts || {});
      setRecords(json.data || {});
    } catch {
      const msg = "Network error while fetching records.";
      setDataError(msg);
      toast.error(msg, "Connection Error");
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/session", { cache: "no-store" });
        if (!mounted) return;
        if (res.ok) {
          const json = await res.json();
          if (json.authenticated) {
            setUser(json.user);
            await fetchAllData();
          }
        }
      } catch {
        // stay logged out
      } finally {
        if (mounted) setCheckingSession(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [fetchAllData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        const msg = json.error || "Invalid credentials.";
        setLoginError(msg);
        toast.error(msg, "Sign In Failed");
        return;
      }
      setPassword("");
      setUser(json.user);
      toast.success(`Signed in as ${json.user?.username || "owner"}.`, "Authenticated");
      await fetchAllData();
    } catch {
      const msg = "Unable to complete sign-in. Please try again.";
      setLoginError(msg);
      toast.error(msg, "Connection Error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {
      // ignore
    }
    setUser(null);
    setSelectedItem(null);
    setRecords({ cookies: [], contacts: [], inquiries: [], leads: [], events: [] });
    toast.info("Signed out of Owner Console.", "Signed Out");
  };

  const handleStatusUpdate = async (collection, id, status) => {
    if (!id || actionBusy) return;
    setActionBusy(true);
    try {
      const res = await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collection, id, status }),
      });
      if (res.ok) {
        await fetchAllData();
        setSelectedItem((prev) =>
          prev && prev.row._id === id
            ? { ...prev, row: { ...prev.row, status } }
            : prev
        );
        toast.success(`Record marked as ${status}.`, "Status Updated");
      } else {
        toast.error("Failed to update record status.", "Update Failed");
      }
    } finally {
      setActionBusy(false);
    }
  };

  const handleDeleteRecord = async (collection, id) => {
    if (!id || actionBusy) return;
    setActionBusy(true);
    try {
      const res = await fetch("/api/admin/data", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collection, id }),
      });
      if (res.ok) {
        if (selectedItem?.row?._id === id) setSelectedItem(null);
        toast.success("Record removed from MongoDB.", "Deleted");
        await fetchAllData();
      } else {
        toast.error("Unable to delete record.", "Delete Failed");
      }
    } finally {
      setActionBusy(false);
    }
  };

  const handleCopyJson = async (row) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(row, null, 2));
      setCopiedId(true);
      toast.success("Document JSON copied to clipboard.", "Copied");
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      toast.error("Unable to copy JSON.", "Copy Failed");
    }
  };

  const handleExportJson = () => {
    const payload =
      activeTab === "overview"
        ? { exportedAt: new Date().toISOString(), dbName, counts, data: records }
        : { exportedAt: new Date().toISOString(), dbName, collection: activeTab, rows: activeRows };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `portfolio-${activeTab}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${activeTab} data as JSON.`, "Exported");
  };

  const totalCount =
    (counts.cookies || 0) +
    (counts.contacts || 0) +
    (counts.inquiries || 0) +
    (counts.leads || 0) +
    (counts.events || 0);

  const activeRows = useMemo(() => {
    if (activeTab === "overview") return [];
    const list = records[activeTab] || [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter((item) => JSON.stringify(item).toLowerCase().includes(q));
  }, [records, activeTab, searchQuery]);

  const overviewTimeline = useMemo(() => {
    const merged = [
      ...(records.cookies || []).map((row) => ({
        collection: "cookies",
        label: "Cookie & Geo",
        title: row.ip || row.ipAnonymized || "Visitor",
        subtitle: `${row.action || "custom"} · ${formatLocation(row.location)}`,
        badge: row.action || "custom",
        at: row.updatedAt || row.createdAt,
        row,
      })),
      ...(records.contacts || []).map((row) => ({
        collection: "contacts",
        label: "Contact",
        title: `${row.name} (${row.email})`,
        subtitle: `${row.topic} · ${formatLocation(row.location)}`,
        badge: row.status || "NEW",
        at: row.createdAt,
        row,
      })),
      ...(records.inquiries || []).map((row) => ({
        collection: "inquiries",
        label: "Inquiry",
        title: `${row.name} (${row.service})`,
        subtitle: `${row.email} · ${formatLocation(row.location)}`,
        badge: row.status || "NEW",
        at: row.createdAt,
        row,
      })),
      ...(records.leads || []).map((row) => ({
        collection: "leads",
        label: "Verified Lead",
        title: row.email,
        subtitle: `${row.lastPurpose} · ${formatLocation(row.location)}`,
        badge: row.verified ? "VERIFIED" : "OTP SENT",
        at: row.updatedAt || row.createdAt,
        row,
      })),
      ...(records.events || []).map((row) => ({
        collection: "events",
        label: "Security Event",
        title: row.eventType,
        subtitle: `${row.actor || "anonymous"} · IP ${row.clientIp || "—"}`,
        badge: row.status || "INFO",
        at: row.timestamp || row.createdAt,
        row,
      })),
    ];

    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? merged.filter((m) => JSON.stringify(m).toLowerCase().includes(q))
      : merged;

    return filtered
      .sort((a, b) => new Date(b.at || 0).getTime() - new Date(a.at || 0).getTime())
      .slice(0, 80);
  }, [records, searchQuery]);

  if (checkingSession) {
    return (
      <div className="max-w-[440px] mx-auto p-6 sm:p-8 rounded-[2px] bg-[#0B0B0D]/95 backdrop-blur-md border border-zinc-800 text-center">
        <p className="font-terminal text-xs uppercase tracking-wider text-zinc-400">
          Verifying owner session...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-[440px] mx-auto p-6 sm:p-8 rounded-[2px] bg-[#0B0B0D]/95 backdrop-blur-md border border-zinc-800 shadow-elevated">
        <div className="flex items-center gap-3 pb-4 mb-6 border-b border-zinc-800">
          <div className="w-10 h-10 rounded-[2px] bg-[#050505] border border-zinc-700 flex items-center justify-center shrink-0">
            <Lock aria-hidden="true" className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-display text-white tracking-tight">
              Owner Console
            </h1>
            <p className="text-xs font-sans text-zinc-400">
              Restricted database &amp; telemetry access
            </p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="admin-username"
              className="block text-[11px] font-terminal uppercase tracking-wider text-zinc-400 mb-1.5"
            >
              Username
            </label>
            <input
              id="admin-username"
              name="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[2px] bg-[#050505] border border-zinc-800 focus:border-white text-sm text-white font-sans placeholder:text-zinc-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[11px] font-terminal uppercase tracking-wider text-zinc-400 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full min-h-[44px] pl-3.5 pr-11 py-2 rounded-[2px] bg-[#050505] border border-zinc-800 focus:border-white text-sm text-white font-sans placeholder:text-zinc-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center text-zinc-400 hover:text-white"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff aria-hidden="true" className="w-4 h-4" />
                ) : (
                  <Eye aria-hidden="true" className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {loginError && (
            <div
              role="alert"
              className="p-3 rounded-[2px] bg-[#050505] border border-zinc-600 text-xs font-sans text-zinc-200"
            >
              {loginError}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-[2px] bg-white hover:bg-zinc-200 disabled:opacity-60 text-[#050505] font-display font-semibold uppercase text-xs tracking-wider transition-colors"
          >
            {submitting ? "Signing In..." : "Sign In"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="rounded-[2px] bg-[#050505]/92 backdrop-blur-md border border-zinc-800 p-4 sm:p-6 lg:p-7 space-y-6 shadow-elevated">
      {/* Top Bar */}
      <div className="pb-5 border-b border-zinc-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-[2px] bg-[#0B0B0D] border border-zinc-700 flex items-center justify-center shrink-0">
            <ShieldCheck aria-hidden="true" className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-white tracking-tight">
                Telemetry &amp; Data Console
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] bg-[#0B0B0D] border border-zinc-700 text-[10px] font-terminal uppercase tracking-wider text-zinc-300">
                <Database aria-hidden="true" className="w-3 h-3" />
                <span>{dbName}</span>
              </span>
            </div>
            <p className="text-xs font-terminal uppercase tracking-wider text-zinc-400 mt-1">
              Owner: {user.username} · Total Stored Records: {totalCount}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="min-h-[40px] px-3.5 py-2 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 hover:border-white text-xs font-terminal uppercase tracking-wider text-zinc-200 hover:text-white transition-colors flex items-center gap-2"
          >
            <Download aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={fetchAllData}
            disabled={loadingData}
            className="min-h-[40px] px-3.5 py-2 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 hover:border-white text-xs font-terminal uppercase tracking-wider text-zinc-200 hover:text-white transition-colors flex items-center gap-2"
          >
            <RefreshCw aria-hidden="true" className={`w-3.5 h-3.5 ${loadingData ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="min-h-[40px] px-3.5 py-2 rounded-[2px] bg-white hover:bg-zinc-200 text-[#050505] text-xs font-terminal font-semibold uppercase tracking-wider transition-colors flex items-center gap-2"
          >
            <LogOut aria-hidden="true" className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* KPI Navigation Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          const count = tab.id === "overview" ? totalCount : counts[tab.id] ?? 0;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedItem(null);
              }}
              className={`p-3.5 rounded-[2px] border text-left transition-colors ${
                active
                  ? "bg-white text-[#050505] border-white"
                  : "bg-[#0B0B0D] text-white border-zinc-800 hover:border-zinc-600"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon
                  aria-hidden="true"
                  className={`w-4 h-4 ${active ? "text-[#050505]" : "text-zinc-400"}`}
                />
                <span className={`text-xl font-bold font-display ${active ? "text-[#050505]" : "text-white"}`}>
                  {count}
                </span>
              </div>
              <div className={`text-[10px] font-terminal uppercase tracking-wider truncate ${active ? "text-[#050505] font-semibold" : "text-zinc-400"}`}>
                {tab.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search across IPs, locations, emails, names, topics, events, or full metadata..."
            className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 focus:border-white text-sm text-white font-sans placeholder:text-zinc-500 focus:outline-none"
          />
        </div>
        <div className="text-[11px] font-terminal uppercase tracking-wider text-zinc-400 shrink-0 px-1">
          Showing {activeTab === "overview" ? overviewTimeline.length : activeRows.length} records
        </div>
      </div>

      {dataError && (
        <div role="alert" className="p-4 rounded-[2px] bg-[#0B0B0D] border border-zinc-700 text-sm text-zinc-200">
          {dataError}
        </div>
      )}

      {/* Main Master-Detail Split Layout */}
      <div className={`grid grid-cols-1 gap-5 ${selectedItem ? "xl:grid-cols-12" : ""}`}>
        <div className={selectedItem ? "xl:col-span-7 min-w-0" : "min-w-0"}>
          {activeTab === "overview" ? (
            <div className="space-y-4">
              {/* Quick Collection Summary Table */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {COLLECTION_TABS.map((colTab) => {
                  const list = records[colTab.id] || [];
                  const latest = list[0];
                  return (
                    <div
                      key={colTab.id}
                      className="p-4 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-terminal uppercase tracking-wider text-zinc-400">
                          {colTab.label} ({counts[colTab.id] ?? 0})
                        </div>
                        <div className="text-sm text-zinc-200 font-sans truncate mt-1">
                          {latest
                            ? latest.email || latest.name || latest.eventType || latest.ip || "Record logged"
                            : "Waiting for incoming activity"}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab(colTab.id)}
                        className="min-h-[34px] px-3 py-1 rounded-[2px] bg-[#050505] border border-zinc-700 hover:border-white text-[11px] font-terminal uppercase tracking-wider text-white shrink-0"
                      >
                        Open
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Unified Activity Stream */}
              <div className="rounded-[2px] bg-[#0B0B0D] border border-zinc-800 overflow-hidden">
                <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
                  <h2 className="text-xs font-terminal uppercase tracking-wider text-white">
                    Unified Live Stream (All Collections)
                  </h2>
                  <span className="text-[11px] font-terminal text-zinc-500">Click any row for full data</span>
                </div>

                {overviewTimeline.length === 0 ? (
                  <div className="p-8 text-center text-xs font-terminal uppercase tracking-wider text-zinc-400">
                    {loadingData ? "Loading telemetry..." : "No records stored yet."}
                  </div>
                ) : (
                  <div className="divide-y divide-zinc-800/80">
                    {overviewTimeline.map((item, idx) => {
                      const isSelected =
                        selectedItem?.row?._id && selectedItem.row._id === item.row?._id;
                      return (
                        <button
                          key={`${item.collection}-${item.row?._id || idx}`}
                          type="button"
                          onClick={() => setSelectedItem({ collection: item.collection, row: item.row })}
                          className={`w-full text-left px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors ${
                            isSelected ? "bg-[#141417]" : "hover:bg-[#101014]"
                          }`}
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-terminal uppercase tracking-wider px-1.5 py-0.5 rounded-[2px] bg-[#050505] border border-zinc-700 text-zinc-300">
                                {item.label}
                              </span>
                              <StatusPill value={item.badge} />
                              <span className="text-sm font-medium text-white truncate">
                                {item.title}
                              </span>
                            </div>
                            <div className="text-xs text-zinc-400 font-sans truncate">
                              {item.subtitle}
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                            <span className="text-[11px] font-terminal text-zinc-500">
                              {formatDate(item.at)}
                            </span>
                            <span className="text-[11px] font-terminal uppercase text-white underline">
                              Full View
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ) : activeRows.length === 0 ? (
            <div className="p-10 rounded-[2px] bg-[#0B0B0D] border border-zinc-800 text-center space-y-2">
              <p className="font-terminal text-xs uppercase tracking-wider text-zinc-300">
                {loadingData ? "Loading MongoDB records..." : `No records found in ${activeTab}.`}
              </p>
              <p className="text-xs text-zinc-500 font-sans max-w-md mx-auto">
                {activeTab === "cookies" &&
                  "Visit the homepage or open Footer -> Cookies to record cookie consent, IP address, geolocation, and device details."}
                {activeTab === "contacts" &&
                  "Messages submitted from the homepage Contact form appear here with IP and location details."}
                {activeTab === "inquiries" &&
                  "Project inquiries submitted from the Services page appear here."}
                {activeTab === "leads" &&
                  "Visitors who request or verify OTPs for Resume / Contact unlock appear here."}
              </p>
            </div>
          ) : (
            <div className="rounded-[2px] bg-[#0B0B0D] border border-zinc-800 overflow-hidden">
              {/* Desktop Full-Width Structured Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-zinc-800 bg-[#050505] text-[10px] font-terminal uppercase tracking-wider text-zinc-400">
                      <th className="py-3 px-4">Timestamp</th>
                      <th className="py-3 px-4">Identity / Primary</th>
                      <th className="py-3 px-4">IP &amp; Location</th>
                      <th className="py-3 px-4">Details</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80">
                    {activeRows.map((row, idx) => {
                      const isSelected = selectedItem?.row?._id === row._id;
                      const primary =
                        activeTab === "cookies"
                          ? row.visitorId || "Anonymous Visitor"
                          : activeTab === "events"
                          ? row.eventType
                          : row.name || row.email;
                      const secondary =
                        activeTab === "cookies"
                          ? `Analytics: ${row.preferences?.analytics ? "On" : "Off"} · Theme: ${row.appearance?.theme || "mono"}`
                          : activeTab === "events"
                          ? row.actor || "anonymous"
                          : row.email || row.topic || "";
                      const ipDisplay = row.ip || row.clientIp || row.ipAnonymized || "—";
                      const locDisplay =
                        activeTab === "events"
                          ? row.metadata?.city || row.metadata?.country || "Audit log"
                          : formatLocation(row.location);
                      const detailDisplay =
                        activeTab === "cookies"
                          ? `${row.action || "custom"} · ${row.device?.path || "/"} · ${row.device?.screen || "—"}`
                          : activeTab === "contacts"
                          ? `${row.topic || "Contact"}: ${row.message || ""}`
                          : activeTab === "inquiries"
                          ? `${row.service || "Service"} (${row.budget || "—"})`
                          : activeTab === "leads"
                          ? `${row.lastPurpose} (${row.verified ? "Verified" : "Pending OTP"})`
                          : JSON.stringify(row.metadata || {});

                      return (
                        <tr
                          key={row._id || idx}
                          onClick={() => setSelectedItem({ collection: activeTab, row })}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? "bg-[#141417]" : "hover:bg-[#101014]"
                          }`}
                        >
                          <td className="py-3 px-4 font-terminal text-[11px] text-zinc-400 whitespace-nowrap align-top">
                            {formatDate(row.updatedAt || row.createdAt || row.timestamp)}
                          </td>
                          <td className="py-3 px-4 align-top max-w-[230px]">
                            <div className="font-semibold text-white truncate">{primary}</div>
                            <div className="text-[11px] text-zinc-400 font-terminal truncate mt-0.5">
                              {secondary}
                            </div>
                          </td>
                          <td className="py-3 px-4 align-top whitespace-nowrap">
                            <div className="font-terminal text-zinc-200">{ipDisplay}</div>
                            <div className="text-[11px] text-zinc-400 mt-0.5">{locDisplay}</div>
                          </td>
                          <td className="py-3 px-4 align-top max-w-[300px]">
                            <div className="flex items-center gap-2 mb-1">
                              {row.status && <StatusPill value={row.status} />}
                              {row.action && <StatusPill value={row.action} />}
                              {activeTab === "leads" && (
                                <StatusPill value={row.verified ? "VERIFIED" : "OTP SENT"} />
                              )}
                            </div>
                            <div className="text-zinc-300 truncate">{detailDisplay}</div>
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap align-top">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedItem({ collection: activeTab, row });
                              }}
                              className="px-2.5 py-1 rounded-[2px] bg-[#050505] border border-zinc-700 hover:border-white text-[10px] font-terminal uppercase tracking-wider text-white"
                            >
                              Full View
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Structured Cards */}
              <div className="md:hidden divide-y divide-zinc-800/80">
                {activeRows.map((row, idx) => (
                  <button
                    key={row._id || idx}
                    type="button"
                    onClick={() => setSelectedItem({ collection: activeTab, row })}
                    className="w-full text-left p-4 space-y-2 hover:bg-[#101014] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-white truncate">
                        {row.name || row.email || row.eventType || row.ip || "Record"}
                      </span>
                      <StatusPill
                        value={
                          row.status ||
                          row.action ||
                          (activeTab === "leads" ? (row.verified ? "VERIFIED" : "OTP SENT") : "INFO")
                        }
                      />
                    </div>
                    <div className="text-xs font-terminal text-zinc-400">
                      IP: {row.ip || row.clientIp || "—"} · {formatLocation(row.location)}
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-terminal text-zinc-500 pt-1">
                      <span>{formatDate(row.updatedAt || row.createdAt || row.timestamp)}</span>
                      <span className="text-white underline">Tap for Full View</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Full Record Inspector Panel (Desktop Side Panel + Mobile Full Modal) */}
        {selectedItem && (
          <aside className="xl:col-span-5">
            <div className="xl:sticky xl:top-24 rounded-[2px] bg-[#0B0B0D] border border-zinc-700 p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-800">
                <div>
                  <span className="text-[10px] font-terminal uppercase tracking-wider text-zinc-400">
                    Full Record Inspector · {selectedItem.collection}
                  </span>
                  <h3 className="text-base font-bold font-display text-white truncate">
                    {selectedItem.row.name ||
                      selectedItem.row.email ||
                      selectedItem.row.eventType ||
                      selectedItem.row.ip ||
                      "Record Details"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-[2px] bg-[#050505] border border-zinc-800 hover:border-white text-zinc-300 hover:text-white"
                  aria-label="Close inspector"
                >
                  <X aria-hidden="true" className="w-4 h-4" />
                </button>
              </div>

              {/* Status Controls (Contacts & Inquiries) */}
              {["contacts", "inquiries"].includes(selectedItem.collection) && selectedItem.row._id && (
                <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-[2px] bg-[#050505] border border-zinc-800">
                  <span className="text-[10px] font-terminal uppercase tracking-wider text-zinc-400">
                    Status
                  </span>
                  <div className="flex items-center gap-1.5">
                    {["NEW", "REVIEWED", "ARCHIVED"].map((st) => {
                      const active = (selectedItem.row.status || "NEW") === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          disabled={actionBusy}
                          onClick={() =>
                            handleStatusUpdate(selectedItem.collection, selectedItem.row._id, st)
                          }
                          className={`px-2 py-1 rounded-[2px] text-[10px] font-terminal uppercase tracking-wider border transition-colors ${
                            active
                              ? "bg-white text-[#050505] border-white font-semibold"
                              : "bg-[#0B0B0D] text-zinc-300 border-zinc-700 hover:border-white"
                          }`}
                        >
                          {st}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Network & Geolocation Full Section */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-terminal uppercase tracking-wider text-zinc-300">
                  <MapPin aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>Network &amp; Geolocation</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <FieldItem
                    label="Client IP"
                    value={selectedItem.row.ip || selectedItem.row.clientIp}
                    mono
                  />
                  <FieldItem label="Anonymized IP" value={selectedItem.row.ipAnonymized} mono />
                  <FieldItem label="City" value={selectedItem.row.location?.city} />
                  <FieldItem label="Region / State" value={selectedItem.row.location?.region} />
                  <FieldItem
                    label="Country"
                    value={
                      selectedItem.row.location?.country || selectedItem.row.location?.countryCode
                    }
                  />
                  <FieldItem label="Timezone" value={selectedItem.row.location?.timezone || selectedItem.row.device?.timezone} mono />
                  <FieldItem
                    label="Coordinates"
                    value={
                      selectedItem.row.location?.latitude != null
                        ? `${selectedItem.row.location.latitude}, ${selectedItem.row.location.longitude}`
                        : null
                    }
                    mono
                  />
                  <FieldItem label="ISP / Org" value={selectedItem.row.location?.isp} />
                </div>
              </div>

              {/* Message / Inquiry / Preferences Full Section */}
              {(selectedItem.row.message || selectedItem.row.description) && (
                <div className="p-3 rounded-[2px] bg-[#050505] border border-zinc-800 space-y-1">
                  <div className="text-[10px] font-terminal uppercase tracking-wider text-zinc-500">
                    Full Message / Description
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-100 font-sans whitespace-pre-wrap leading-relaxed">
                    {selectedItem.row.message || selectedItem.row.description}
                  </p>
                </div>
              )}

              {/* Device & Client Details */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-terminal uppercase tracking-wider text-zinc-300">
                  <Monitor aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>Client &amp; Device Context</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <FieldItem label="Language" value={selectedItem.row.device?.language} mono />
                  <FieldItem label="Screen" value={selectedItem.row.device?.screen} mono />
                  <FieldItem label="Page Path" value={selectedItem.row.device?.path} mono />
                  <FieldItem label="Referrer" value={selectedItem.row.device?.referrer} mono />
                </div>
                <FieldItem
                  label="Full User-Agent"
                  value={selectedItem.row.device?.userAgent || selectedItem.row.userAgent}
                  mono
                />
              </div>

              {/* Full Raw MongoDB Document JSON */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-terminal uppercase tracking-wider text-zinc-300">
                    Complete Document (JSON)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyJson(selectedItem.row)}
                      className="px-2.5 py-1 rounded-[2px] bg-[#050505] border border-zinc-700 hover:border-white text-[10px] font-terminal uppercase tracking-wider text-zinc-200 flex items-center gap-1.5"
                    >
                      {copiedId ? (
                        <Check aria-hidden="true" className="w-3 h-3" />
                      ) : (
                        <Copy aria-hidden="true" className="w-3 h-3" />
                      )}
                      <span>{copiedId ? "Copied" : "Copy"}</span>
                    </button>

                    {selectedItem.row._id && (
                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() =>
                          handleDeleteRecord(selectedItem.collection, selectedItem.row._id)
                        }
                        className="px-2.5 py-1 rounded-[2px] bg-[#050505] border border-zinc-700 hover:border-white text-[10px] font-terminal uppercase tracking-wider text-zinc-300 hover:text-white flex items-center gap-1"
                        title="Delete record from MongoDB"
                      >
                        <Trash2 aria-hidden="true" className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>

                <pre className="p-3 rounded-[2px] bg-[#020203] border border-zinc-800 text-[11px] font-terminal text-zinc-300 overflow-x-auto max-h-[280px] overflow-y-auto leading-relaxed">
                  {JSON.stringify(selectedItem.row, null, 2)}
                </pre>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
