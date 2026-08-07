import { Sidebar } from "@/components/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { UserRound, Bell, Wallet, ShieldAlert } from "lucide-react";

export function Settings() {
  // Profile fields — later pre-filled from GET /api/user and saved via PUT/PATCH
  const [profile, setProfile] = useState({
    name: "Ankit Sangroula",
    email: "",
  });

  // Preferences — later loaded/saved via /api/settings
  const [preferences, setPreferences] = useState({
    currency: "USD",
    monthlyBudget: "",
  });

  // Notification toggles — later saved via /api/settings
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    budgetWarnings: true,
    weeklySummary: false,
  });

  // Password fields — later sent to a change-password endpoint
  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Simple save handlers — for now they just log; your backend teammate
  // wires these to real API calls (fetch/axios PUT or POST requests).
  const saveProfile = () => {
    console.log("Save profile:", profile);
  };

  const savePreferences = () => {
    console.log("Save preferences:", preferences);
  };

  const saveNotifications = (updated) => {
    console.log("Save notifications:", updated);
  };

  const changePassword = () => {
    if (!security.currentPassword || !security.newPassword) return;

    if (security.newPassword !== security.confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    console.log("Change password:", security);

    setSecurity({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const clearAllData = () => {
    const confirmed = window.confirm(
      "This will permanently delete all your transaction data. Continue?"
    );

    if (!confirmed) return;

    // Later: DELETE /api/transactions (or similar) on the backend
    console.log("Clear all data requested");
  };

  const toggleNotification = (key) => {
    setNotifications((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      saveNotifications(updated);
      return updated;
    });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-6 ml-64">
        {/* PAGE HEADER */}
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Manage your account, preferences, and data
          </p>
        </div>

        <div className="space-y-6 mt-8 max-w-3xl">
          {/* PROFILE SECTION */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <UserRound className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-semibold text-lg">Profile</h2>
                <p className="text-sm text-muted-foreground">
                  Your personal information
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <Input
                  className="mt-1"
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-sm font-medium">Email</label>
                <Input
                  type="email"
                  className="mt-1"
                  placeholder="you@example.com"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="flex justify-end mt-5">
              <Button onClick={saveProfile}>Save Profile</Button>
            </div>
          </div>

          {/* BUDGET & CURRENCY SECTION */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-semibold text-lg">Budget & Currency</h2>
                <p className="text-sm text-muted-foreground">
                  Control how your finances are tracked
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Currency</label>
                <select
                  className="w-full border rounded-md px-3 py-2 mt-1"
                  value={preferences.currency}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      currency: e.target.value,
                    })
                  }
                >
                  <option value="USD">USD ($)</option>
                  <option value="NPR">NPR (Rs)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Monthly Budget
                </label>
                <Input
                  type="number"
                  className="mt-1"
                  placeholder="e.g. 5000"
                  value={preferences.monthlyBudget}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      monthlyBudget: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="flex justify-end mt-5">
              <Button onClick={savePreferences}>Save Preferences</Button>
            </div>
          </div>

          {/* NOTIFICATIONS SECTION */}
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-semibold text-lg">Notifications</h2>
                <p className="text-sm text-muted-foreground">
                  Choose what you want to be notified about
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Email Alerts</p>
                  <p className="text-xs text-muted-foreground">
                    Get notified by email for new transactions
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="w-5 h-5"
                  checked={notifications.emailAlerts}
                  onChange={() => toggleNotification("emailAlerts")}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Budget Warnings</p>
                  <p className="text-xs text-muted-foreground">
                    Alert me when I'm close to my monthly budget
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="w-5 h-5"
                  checked={notifications.budgetWarnings}
                  onChange={() => toggleNotification("budgetWarnings")}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Weekly Summary</p>
                  <p className="text-xs text-muted-foreground">
                    Receive a weekly overview of your spending
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="w-5 h-5"
                  checked={notifications.weeklySummary}
                  onChange={() => toggleNotification("weeklySummary")}
                />
              </div>
            </div>
          </div>

          {/* SECURITY SECTION */}
          <div className="bg-white border rounded-xl p-6">
            <h2 className="font-semibold text-lg mb-1">Password</h2>
            <p className="text-sm text-muted-foreground mb-5">
              Update your account password
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">
                  Current Password
                </label>
                <Input
                  type="password"
                  className="mt-1"
                  value={security.currentPassword}
                  onChange={(e) =>
                    setSecurity({
                      ...security,
                      currentPassword: e.target.value,
                    })
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">
                    New Password
                  </label>
                  <Input
                    type="password"
                    className="mt-1"
                    value={security.newPassword}
                    onChange={(e) =>
                      setSecurity({
                        ...security,
                        newPassword: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">
                    Confirm New Password
                  </label>
                  <Input
                    type="password"
                    className="mt-1"
                    value={security.confirmPassword}
                    onChange={(e) =>
                      setSecurity({
                        ...security,
                        confirmPassword: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-5">
              <Button onClick={changePassword}>Update Password</Button>
            </div>
          </div>

          {/* DANGER ZONE */}
          <div className="bg-white border border-red-200 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h2 className="font-semibold text-lg text-red-600">
                  Danger Zone
                </h2>
                <p className="text-sm text-muted-foreground">
                  Irreversible actions
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div>
                <p className="text-sm font-medium">Clear All Data</p>
                <p className="text-xs text-muted-foreground">
                  Permanently delete every transaction record
                </p>
              </div>

              <Button variant="destructive" onClick={clearAllData}>
                Clear Data
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}