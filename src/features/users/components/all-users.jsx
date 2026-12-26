"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  ShieldCheck,
  ShieldBan,
  MapPin,
  RefreshCw,
  LoaderCircle,
  MoreHorizontal,
  Ban,
  UserCheck,
  ShieldPlus,
} from "lucide-react";
import { toast } from "sonner";
import ConfirmDialog from "@/components/shared/confirm-dialog";
import { apiRequest } from "@/services/api-client";

const filters = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Blocked", value: "blocked" },
];

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const getRoleLabel = (role) => {
  const labels = {
    donor: "Donor",
    volunteer: "Volunteer",
    admin: "Admin",
  };

  return labels[role] || role;
};

export default function AllUsers() {
  const [users, setUsers] = useState([]);
  const [currentUserId, setCurrentUserId] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [openActionId, setOpenActionId] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);

  // Close the active menu when clicking outside or pressing Escape.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!event.target.closest("[data-user-actions]")) {
        setOpenActionId(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpenActionId(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [usersResult, profileResult] = await Promise.all([
        apiRequest("/api/users"),
        apiRequest("/api/users/me"),
      ]);

      setUsers(usersResult.data || []);
      setCurrentUserId(profileResult.data?._id || "");
      setOpenActionId(null);
    } catch (err) {
      setError(err.message || "Failed to load users.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesFilter = filter === "all" || user.status === filter;

      const matchesSearch =
        !normalizedSearch ||
        user.name?.toLowerCase().includes(normalizedSearch) ||
        user.email?.toLowerCase().includes(normalizedSearch);

      return matchesFilter && matchesSearch;
    });
  }, [users, filter, search]);

  const stats = useMemo(
    () => ({
      total: users.length,
      active: users.filter((user) => user.status === "active").length,
      blocked: users.filter((user) => user.status === "blocked").length,
    }),
    [users],
  );

  const toggleActionMenu = (userId) => {
    setOpenActionId((currentId) => (currentId === userId ? null : userId));
  };

  const updateUserStatus = (user) => {
    const nextStatus = user.status === "active" ? "blocked" : "active";

    setPendingAction({
      type: "status",
      user,
      nextStatus,
    });
  };

  const updateUserRole = (user, nextRole) => {
    setPendingAction({
      type: "role",
      user,
      nextRole,
    });
  };

  const handleConfirmAction = async () => {
    if (!pendingAction) return;

    const { type, user } = pendingAction;

    try {
      setUpdatingId(user._id);

      if (type === "status") {
        await apiRequest(`/api/users/${user._id}/status`, {
          method: "PATCH",
          body: JSON.stringify({ status: pendingAction.nextStatus }),
        });

        toast.success(
          pendingAction.nextStatus === "blocked"
            ? "User blocked successfully."
            : "User unblocked successfully.",
        );
      } else {
        await apiRequest(`/api/users/${user._id}/role`, {
          method: "PATCH",
          body: JSON.stringify({ role: pendingAction.nextRole }),
        });

        toast.success(
          `User promoted to ${getRoleLabel(pendingAction.nextRole)} successfully.`,
        );
      }

      setPendingAction(null);
      await fetchUsers();
    } catch (err) {
      toast.error(
        err.message ||
          (type === "status"
            ? "Failed to update user status."
            : "Failed to update user role."),
      );
    } finally {
      setUpdatingId("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
            Administration
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Manage Users
          </h1>

          <p className="mt-1 text-sm text-muted">
            Manage accounts, monitor status and assign user roles.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchUsers}
          disabled={loading}
          className="inline-flex h-9 w-fit items-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs font-semibold text-foreground transition hover:border-brand/40 hover:text-brand disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard
          icon={Users}
          label="Total Users"
          value={stats.total}
          description="Registered accounts"
        />

        <StatCard
          icon={ShieldCheck}
          label="Active Users"
          value={stats.active}
          description="Currently active"
        />

        <StatCard
          icon={ShieldBan}
          label="Blocked Users"
          value={stats.blocked}
          description="Restricted accounts"
        />
      </div>

      {/* Users Section */}
      <section className="rounded-xl border border-border bg-surface">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 rounded-t-xl border-b border-border p-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-base font-bold text-foreground">
              All Accounts
            </h2>

            <p className="mt-0.5 text-xs text-muted">
              Showing {filteredUsers.length} of {users.length} users
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            {/* Search */}
            <div className="relative min-w-0 sm:w-60">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name or email..."
                className="h-9 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-xs text-foreground outline-none transition placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/10"
              />
            </div>

            {/* Filters */}
            <div className="flex w-fit items-center rounded-lg border border-border bg-background p-1">
              {filters.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => {
                    setFilter(item.value);
                    setOpenActionId(null);
                  }}
                  className={`rounded-md px-3 py-1.5 text-[11px] font-semibold transition ${
                    filter === item.value
                      ? "bg-brand text-white shadow-sm"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3">
            <LoaderCircle size={26} className="animate-spin text-brand" />
            <p className="text-xs text-muted">Loading users...</p>
          </div>
        ) : error ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <ShieldBan size={30} className="text-danger" />

            <h3 className="mt-3 text-sm font-bold text-foreground">
              Unable to load users
            </h3>

            <p className="mt-1.5 max-w-md text-xs text-muted">{error}</p>

            <button
              type="button"
              onClick={fetchUsers}
              className="btn-primary mt-4 px-4 py-2 text-xs"
            >
              Try Again
            </button>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <Users size={32} className="text-muted" />

            <h3 className="mt-3 text-sm font-bold text-foreground">
              No users found
            </h3>

            <p className="mt-1.5 text-xs text-muted">
              {search
                ? "Try a different name or email."
                : "There are no users in this category."}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block">
              <table className="w-full table-fixed border-collapse text-left">
                <colgroup>
                  <col className="w-[27%]" />
                  <col className="w-[12%]" />
                  <col className="w-[23%]" />
                  <col className="w-[12%]" />
                  <col className="w-[13%]" />
                  <col className="w-[13%]" />
                </colgroup>

                <thead className="bg-background">
                  <tr className="border-b border-border">
                    <th
                      scope="col"
                      className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-muted"
                    >
                      User
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-muted"
                    >
                      Blood Group
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-muted"
                    >
                      Location
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-muted"
                    >
                      Role
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-muted"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-muted"
                    >
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {filteredUsers.map((user) => (
                    <UserTableRow
                      key={user._id}
                      user={user}
                      isSelf={user._id === currentUserId}
                      updating={updatingId === user._id}
                      menuOpen={openActionId === user._id}
                      onToggleMenu={() => toggleActionMenu(user._id)}
                      onCloseMenu={() => setOpenActionId(null)}
                      onStatusChange={updateUserStatus}
                      onRoleChange={updateUserRole}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile and Tablet Cards */}
            <div className="grid gap-3 p-3 lg:hidden">
              {filteredUsers.map((user) => (
                <UserMobileCard
                  key={user._id}
                  user={user}
                  isSelf={user._id === currentUserId}
                  updating={updatingId === user._id}
                  menuOpen={openActionId === user._id}
                  onToggleMenu={() => toggleActionMenu(user._id)}
                  onCloseMenu={() => setOpenActionId(null)}
                  onStatusChange={updateUserStatus}
                  onRoleChange={updateUserRole}
                />
              ))}
            </div>
          </>
        )}
      </section>
      <ConfirmDialog
        open={Boolean(pendingAction)}
        title={
          pendingAction?.type === "status"
            ? pendingAction.nextStatus === "blocked"
              ? "Block User?"
              : "Unblock User?"
            : pendingAction?.nextRole === "admin"
              ? "Promote to Admin?"
              : "Promote to Volunteer?"
        }
        description={
          pendingAction?.type === "status"
            ? `Are you sure you want to ${
                pendingAction.nextStatus === "blocked" ? "block" : "unblock"
              } ${pendingAction.user.name}?`
            : `Are you sure you want to make ${pendingAction?.user.name} a ${getRoleLabel(
                pendingAction?.nextRole,
              )}?`
        }
        confirmLabel={
          pendingAction?.type === "status"
            ? pendingAction.nextStatus === "blocked"
              ? "Block User"
              : "Unblock User"
            : "Confirm Promotion"
        }
        variant={
          pendingAction?.type === "status" &&
          pendingAction.nextStatus === "blocked"
            ? "danger"
            : "default"
        }
        isLoading={Boolean(updatingId)}
        onConfirm={handleConfirmAction}
        onCancel={() => setPendingAction(null)}
      />
    </div>
  );
}

function StatCard({ icon: Icon, label, value, description }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-muted">{label}</p>

          <p className="mt-1.5 text-2xl font-bold tabular-nums text-foreground">
            {value}
          </p>

          <p className="mt-0.5 text-[11px] text-muted">{description}</p>
        </div>

        <div className="rounded-lg bg-brand-light p-2.5 text-brand">
          <Icon size={19} />
        </div>
      </div>
    </div>
  );
}

function UserAvatar({ user }) {
  return user.image ? (
    <img
      src={user.image}
      alt={user.name || "User"}
      className="h-9 w-9 shrink-0 rounded-full border border-border object-cover"
    />
  ) : (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-light text-xs font-bold text-brand">
      {getInitials(user.name)}
    </div>
  );
}

function StatusBadge({ status }) {
  const isActive = status === "active";

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-semibold ${
        isActive
          ? "bg-emerald-500/10 text-emerald-600"
          : "bg-red-500/10 text-red-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-emerald-500" : "bg-red-500"
        }`}
      />

      {isActive ? "Active" : "Blocked"}
    </span>
  );
}

function RoleBadge({ role }) {
  const styles = {
    admin: "bg-purple-500/10 text-purple-600",
    volunteer: "bg-blue-500/10 text-blue-600",
    donor: "bg-brand-light text-brand",
  };

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-semibold ${
        styles[role] || "bg-background text-muted"
      }`}
    >
      {getRoleLabel(role)}
    </span>
  );
}

function UserActions({
  user,
  isSelf,
  updating,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onStatusChange,
  onRoleChange,
}) {
  if (isSelf) {
    return <span className="text-xs font-medium text-muted">Your account</span>;
  }

  if (updating) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-muted">
        <LoaderCircle size={14} className="animate-spin" />
        Updating...
      </span>
    );
  }

  const menuItem =
    "flex w-full items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-xs font-medium transition";

  return (
    <div data-user-actions className="relative flex justify-end">
      <button
        type="button"
        aria-label={`Actions for ${user.name}`}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onClick={onToggleMenu}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted transition hover:border-brand/40 hover:bg-brand-light hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
      >
        <MoreHorizontal size={19} />
      </button>

      {menuOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-border bg-surface p-1.5 shadow-xl"
        >
          <p className="px-3 pb-1.5 pt-2 text-[10px] font-bold uppercase tracking-wider text-muted">
            Account Actions
          </p>

          {/* Block / Unblock */}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onCloseMenu();
              onStatusChange(user);
            }}
            className={`${menuItem} ${
              user.status === "active"
                ? "text-red-600 hover:bg-red-500/10"
                : "text-emerald-600 hover:bg-emerald-500/10"
            }`}
          >
            {user.status === "active" ? (
              <Ban size={15} />
            ) : (
              <ShieldCheck size={15} />
            )}

            {user.status === "active" ? "Block User" : "Unblock User"}
          </button>

          {/* Role Management */}
          {user.status === "active" && user.role !== "admin" && (
            <>
              {user.role === "donor" && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onCloseMenu();
                    onRoleChange(user, "volunteer");
                  }}
                  className={`${menuItem} text-blue-600 hover:bg-blue-500/10`}
                >
                  <UserCheck size={15} />
                  Make Volunteer
                </button>
              )}

              {(user.role === "donor" || user.role === "volunteer") && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onCloseMenu();
                    onRoleChange(user, "admin");
                  }}
                  className={`${menuItem} text-purple-600 hover:bg-purple-500/10`}
                >
                  <ShieldPlus size={15} />
                  Make Admin
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function UserTableRow({
  user,
  isSelf,
  updating,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onStatusChange,
  onRoleChange,
}) {
  const cellClass = "px-4 py-3 align-middle";

  return (
    <tr className="transition hover:bg-background/50">
      <td className={cellClass}>
        <div className="flex min-w-0 items-center gap-2.5">
          <UserAvatar user={user} />

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {user.name}
            </p>

            <p className="mt-0.5 truncate text-xs text-muted">{user.email}</p>
          </div>
        </div>
      </td>

      <td className={cellClass}>
        <span className="text-sm font-bold text-brand">
          {user.bloodGroup || "—"}
        </span>
      </td>

      <td className={cellClass}>
        <div className="flex min-w-0 items-center gap-1.5 text-xs text-muted">
          <MapPin size={13} className="shrink-0" />

          <span className="truncate">
            {[user.upazila, user.district].filter(Boolean).join(", ") || "—"}
          </span>
        </div>
      </td>

      <td className={cellClass}>
        <RoleBadge role={user.role} />
      </td>

      <td className={cellClass}>
        <StatusBadge status={user.status} />
      </td>

      <td className={`${cellClass} text-right`}>
        <UserActions
          user={user}
          isSelf={isSelf}
          updating={updating}
          menuOpen={menuOpen}
          onToggleMenu={onToggleMenu}
          onCloseMenu={onCloseMenu}
          onStatusChange={onStatusChange}
          onRoleChange={onRoleChange}
        />
      </td>
    </tr>
  );
}

function UserMobileCard({
  user,
  isSelf,
  updating,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onStatusChange,
  onRoleChange,
}) {
  return (
    <article className="rounded-xl border border-border bg-surface p-4 shadow-sm">
      {/* Profile Header */}
      <div className="flex min-w-0 items-start gap-3">
        <UserAvatar user={user} />

        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="truncate text-sm font-bold leading-5 text-foreground">
            {user.name || "Unknown User"}
          </h3>

          <p className="mt-1 truncate text-xs leading-4 text-muted">
            {user.email}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <RoleBadge role={user.role} />
            <StatusBadge status={user.status} />
          </div>
        </div>

        {/* Three Dot Menu */}
        <div className="shrink-0">
          <UserActions
            user={user}
            isSelf={isSelf}
            updating={updating}
            menuOpen={menuOpen}
            onToggleMenu={onToggleMenu}
            onCloseMenu={onCloseMenu}
            onStatusChange={onStatusChange}
            onRoleChange={onRoleChange}
          />
        </div>
      </div>

      {/* User Information */}
      <div className="mt-4 grid grid-cols-2 divide-x divide-border rounded-lg border border-border bg-background">
        <div className="min-w-0 px-3 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
            Blood Group
          </p>

          <p className="mt-2 text-base font-bold leading-5 text-brand">
            {user.bloodGroup || "—"}
          </p>
        </div>

        <div className="min-w-0 px-3 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
            Location
          </p>

          <p className="mt-2 break-words text-xs font-medium leading-5 text-foreground">
            {[user.upazila, user.district].filter(Boolean).join(", ") || "—"}
          </p>
        </div>
      </div>
    </article>
  );
}
