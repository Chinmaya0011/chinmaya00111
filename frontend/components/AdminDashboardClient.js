"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Cookie,
  Eye,
  EyeOff,
  FileCheck2,
  Globe,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Briefcase,
} from "lucide-react";

const TABS = [
  { id: "cookies", label: "Cookies & Geo", icon: Cookie },
  { id: "contacts", label: "Contacts", icon: Mail },
  { id: "inquiries", label: "Inquiries", icon: Briefcase },
  { id: "leads", label: "Verified Leads", icon: FileCheck2 },
  { id: "events", label: "Audit Events", icon: ShieldAlert },
];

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
  if (!loc) return "Unknown location";
  const parts = [loc.city, loc.region, loc.country].filter(Boolean);
  if (parts.length > 0) return parts.join(", ");
  if (loc.timezone) return `TZ: ${loc.timezone}`;
  return loc.source === "local_network" ? "Localhost / Private Network" : "Unknown location";
}

export default function AdminDashboardClient() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [user, setUser] = useState(null);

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
  const [activeTab, setActiveTab] = useState("cookies");
  const [searchQuery, setSearchQuery] = useState("");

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
        setDataError(json.error || "Unable to load database records.");
        return;
      }
      setUser(json.user || null);
      setCounts(json.counts || {});
      setRecords(json.data || {});
    } catch {
      setDataError("Network error while fetching records.");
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
        setLoginError(json.error || "Invalid credentials.");
        return;
      }
      setPassword("");
      setUser(json.user);
      await fetchAllData();
    } catch {
      setLoginError("Unable to complete sign-in. Please try again.");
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
    setRecords({ cookies: [], contacts: [], inquiries: [], leads: [], events: [] });
  };

  const activeRows = useMemo(() => {
    const list = records[activeTab] || [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter((item) => JSON.stringify(item).toLowerCase().includes(q));
  }, [records, activeTab, searchQuery]);

  if (checkingSession) {
    return (
      <div className="max-w-[440px] mx-auto p-6 sm:p-8 rounded-[2px] bg-[#0B0B0D]/90 border border-zinc-800 text-center">
        <p className="font-terminal text-xs uppercase tracking-wider text-zinc-400">
          Verifying session...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-[440px] mx-auto p-6 sm:p-8 rounded-[2px] bg-[#0B0B0D]/92 backdrop-blur-md border border-zinc-800">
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
    <div className="max-w-[1280px] mx-auto space-y-6">
      {/* Header */}
      <div className="p-5 sm:p-6 rounded-[2px] bg-[#0B0B0D]/90 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[2px] bg-[#050505] border border-zinc-700 flex items-center justify-center shrink-0">
            <ShieldCheck aria-hidden="true" className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-display text-white tracking-tight">
              Collected Data Console
            </h1>
            <p className="text-xs font-terminal uppercase tracking-wider text-zinc-400 mt-0.5">
              Signed in as {user.username} ({user.role})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={fetchAllData}
            disabled={loadingData}
            className="min-h-[40px] px-3.5 py-2 rounded-[2px] bg-[#050505] border border-zinc-800 hover:border-white text-xs font-terminal uppercase tracking-wider text-zinc-200 hover:text-white transition-colors flex items-center gap-2"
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

      {/* Stat Cards / Collection Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`p-4 rounded-[2px] border text-left transition-colors ${
                active
                  ? "bg-white text-[#050505] border-white"
                  : "bg-[#0B0B0D]/90 text-white border-zinc-800 hover:border-zinc-600"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon
                  aria-hidden="true"
                  className={`w-4 h-4 ${active ? "text-[#050505]" : "text-zinc-400"}`}
                />
                <span
                  className={`text-xl font-bold font-display ${
                    active ? "text-[#050505]" : "text-white"
                  }`}
                >
                  {counts[tab.id] ?? 0}
                </span>
              </div>
              <div
                className={`text-[11px] font-terminal uppercase tracking-wider ${
                  active ? "text-[#050505] font-semibold" : "text-zinc-400"
                }`}
              >
                {tab.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search
          aria-hidden="true"
          className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Filter ${TABS.find((t) => t.id === activeTab)?.label || "records"} by IP, city, email, name, or text...`}
          className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-[2px] bg-[#0B0B0D]/90 border border-zinc-800 focus:border-white text-sm text-white font-sans placeholder:text-zinc-500 focus:outline-none"
        />
      </div>

      {dataError && (
        <div role="alert" className="p-4 rounded-[2px] bg-[#0B0B0D] border border-zinc-700 text-sm text-zinc-200">
          {dataError}
        </div>
      )}

      {/* Records List */}
      <div className="space-y-3">
        {activeRows.length === 0 ? (
          <div className="p-8 rounded-[2px] bg-[#0B0B0D]/90 border border-zinc-800 text-center">
            <p className="font-terminal text-xs uppercase tracking-wider text-zinc-400">
              {loadingData ? "Loading MongoDB records..." : "No matching records in this collection yet."}
            </p>
          </div>
        ) : (
          activeRows.map((row) => (
            <div
              key={row._id || row.id || row.inquiryId || Math.random()}
              className="p-4 sm:p-5 rounded-[2px] bg-[#0B0B0D]/92 border border-zinc-800 space-y-3"
            >
              {activeTab === "cookies" && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-zinc-800">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-[2px] bg-white text-[#050505] text-[10px] font-terminal uppercase font-semibold">
                        {row.action || "custom"}
                      </span>
                      <span className="text-xs font-terminal text-white">
                        IP: {row.ip || row.ipAnonymized || "—"}
                      </span>
                      {row.visitorId && (
                        <span className="text-[11px] font-terminal text-zinc-400">
                          ID: {row.visitorId.slice(0, 12)}...
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-terminal text-zinc-400">
                      {formatDate(row.updatedAt || row.createdAt)}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                    <div>
                      <span className="block text-[10px] font-terminal uppercase text-zinc-500">Location</span>
                      <span className="text-zinc-200 flex items-center gap-1.5 mt-0.5">
                        <Globe aria-hidden="true" className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                        <span>{formatLocation(row.location)}</span>
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-terminal uppercase text-zinc-500">Consent</span>
                      <span className="text-zinc-200 block mt-0.5">
                        Analytics: {row.preferences?.analytics ? "Yes" : "No"} · Marketing: {row.preferences?.marketing ? "Yes" : "No"}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-terminal uppercase text-zinc-500">Display &amp; Screen</span>
                      <span className="text-zinc-200 block mt-0.5">
                        {row.appearance?.theme || "mono"} · {row.appearance?.fontSize || "standard"} · {row.device?.screen || "—"}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-terminal uppercase text-zinc-500">Route / Lang</span>
                      <span className="text-zinc-200 block mt-0.5 truncate">
                        {row.device?.path || "/"} ({row.device?.language || "—"})
                      </span>
                    </div>
                  </div>

                  {(row.location?.isp || row.device?.userAgent) && (
                    <div className="pt-2 border-t border-zinc-800/70 text-[11px] font-terminal text-zinc-400 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span>{row.location?.isp ? `ISP: ${row.location.isp}` : ""}</span>
                      <span className="truncate max-w-full sm:max-w-[65%]">{row.device?.userAgent}</span>
                    </div>
                  )}
                </>
              )}

              {activeTab === "contacts" && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-zinc-800">
                    <div>
                      <span className="text-sm font-semibold text-white font-display">{row.name}</span>
                      <span className="text-xs font-terminal text-zinc-400 ml-2.5">{row.email}</span>
                    </div>
                    <span className="text-[11px] font-terminal text-zinc-400">
                      {formatDate(row.createdAt)}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-terminal text-zinc-300">
                    <span className="px-2 py-0.5 rounded-[2px] bg-[#050505] border border-zinc-700">{row.topic}</span>
                    <span>IP: {row.ip}</span>
                    <span>· {formatLocation(row.location)}</span>
                  </div>
                  <p className="text-sm text-zinc-200 font-sans whitespace-pre-wrap leading-relaxed">
                    {row.message}
                  </p>
                </>
              )}

              {activeTab === "inquiries" && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-zinc-800">
                    <div>
                      <span className="text-sm font-semibold text-white font-display">{row.name}</span>
                      {row.company && <span className="text-xs text-zinc-400 ml-2">({row.company})</span>}
                      <span className="text-xs font-terminal text-zinc-400 ml-2.5">{row.email}</span>
                    </div>
                    <span className="text-[11px] font-terminal text-zinc-400">
                      {formatDate(row.createdAt)}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-terminal text-zinc-300">
                    <span className="px-2 py-0.5 rounded-[2px] bg-[#050505] border border-zinc-700">{row.service}</span>
                    {row.budget && <span>Budget: {row.budget}</span>}
                    {row.timeline && <span>· Timeline: {row.timeline}</span>}
                    {row.phone && <span>· Phone: {row.phone}</span>}
                    <span>· IP: {row.ip} ({formatLocation(row.location)})</span>
                  </div>
                  <p className="text-sm text-zinc-200 font-sans whitespace-pre-wrap leading-relaxed">
                    {row.description}
                  </p>
                </>
              )}

              {activeTab === "leads" && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-white font-terminal">{row.email}</span>
                      <span
                        className={`px-2 py-0.5 rounded-[2px] text-[10px] font-terminal uppercase ${
                          row.verified
                            ? "bg-white text-[#050505] font-semibold"
                            : "bg-[#050505] border border-zinc-700 text-zinc-300"
                        }`}
                      >
                        {row.verified ? "Verified" : "OTP Requested"}
                      </span>
                    </div>
                    <div className="text-xs font-terminal text-zinc-400">
                      Purpose: {row.lastPurpose} · IP: {row.ip} · {formatLocation(row.location)}
                    </div>
                  </div>
                  <div className="text-[11px] font-terminal text-zinc-400 sm:text-right">
                    <div>{formatDate(row.updatedAt || row.createdAt)}</div>
                    <div>
                      Requests: {row.requestCount || 0} · Verified: {row.verifiedCount || 0}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "events" && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-[2px] bg-[#050505] border border-zinc-700 text-[10px] font-terminal uppercase text-zinc-200">
                        {row.status || "INFO"}
                      </span>
                      <span className="text-xs font-terminal font-semibold text-white">
                        {row.eventType}
                      </span>
                      <span className="text-xs font-terminal text-zinc-400">
                        {row.actor} · {row.clientIp}
                      </span>
                    </div>
                    {row.metadata && Object.keys(row.metadata).length > 0 && (
                      <div className="text-[11px] font-terminal text-zinc-400 break-all">
                        {JSON.stringify(row.metadata)}
                      </div>
                    )}
                  </div>
                  <span className="text-[11px] font-terminal text-zinc-400 shrink-0">
                    {formatDate(row.timestamp || row.createdAt)}
                  </span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
