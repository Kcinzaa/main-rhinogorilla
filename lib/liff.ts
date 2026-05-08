"use client";

export type PortalLineProfile = {
  userId: string;
  displayName: string;
  pictureUrl?: string;
  isAdmin: boolean;
  source: "liff" | "dev";
};

function canUseDevProfile() {
  return (
    process.env.NEXT_PUBLIC_USE_DEV_LINE === "true" ||
    process.env.NEXT_PUBLIC_ENABLE_DEV_LINE_PROFILE === "true" ||
    process.env.NODE_ENV === "development"
  );
}

function getAdminIds() {
  return String(process.env.NEXT_PUBLIC_ADMIN_LINE_USER_IDS || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
}

function markAdmin(profile: Omit<PortalLineProfile, "isAdmin">): PortalLineProfile {
  return {
    ...profile,
    isAdmin: getAdminIds().includes(profile.userId),
  };
}

function getDevProfile(): PortalLineProfile {
  return markAdmin({
    userId: process.env.NEXT_PUBLIC_DEV_LINE_USER_ID || "demo-line-user-001",
    displayName: process.env.NEXT_PUBLIC_DEV_LINE_DISPLAY_NAME || "LINE User",
    pictureUrl: process.env.NEXT_PUBLIC_DEV_LINE_PICTURE_URL || "",
    source: "dev",
  });
}

export async function getPortalLineProfile(): Promise<PortalLineProfile> {
  const liffId = process.env.NEXT_PUBLIC_LIFF_ID;

  if (!liffId) {
    if (canUseDevProfile()) return getDevProfile();
    throw new Error("Missing NEXT_PUBLIC_LIFF_ID");
  }

  if (typeof window === "undefined") {
    return getDevProfile();
  }

  try {
    const liff = (await import("@line/liff")).default;

    await liff.init({ liffId });

    if (!liff.isLoggedIn()) {
      liff.login();

      if (canUseDevProfile()) return getDevProfile();
      throw new Error("Redirecting to LINE Login");
    }

    const profile = await liff.getProfile();

    return markAdmin({
      userId: profile.userId,
      displayName: profile.displayName || "LINE User",
      pictureUrl: profile.pictureUrl || "",
      source: "liff",
    });
  } catch (error) {
    if (canUseDevProfile()) return getDevProfile();
    throw error;
  }
}

export async function openPortalTarget(url: string) {
  if (typeof window === "undefined") return;

  try {
    const liffId = process.env.NEXT_PUBLIC_LIFF_ID;
    if (!liffId) {
      window.location.href = url;
      return;
    }

    const liff = (await import("@line/liff")).default;
    await liff.init({ liffId });

    if (liff.isInClient()) {
      liff.openWindow({
        url,
        external: false,
      });
      return;
    }
  } catch {
    // Fall back to normal navigation below.
  }

  window.location.href = url;
}
