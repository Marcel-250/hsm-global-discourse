import { auth } from "@/auth";
import { UserRole } from "@/types";

export async function getCurrentUser() {
  const session = await auth();
  return session?.user;
}

export async function getCurrentUserWithProfile() {
  const session = await auth();
  if (!session?.user) return null;

  const { prisma } = require("./prisma");
  const user = await prisma.user.findUnique({
    where: { id: (session.user as any).id },
    include: {
      profile: true,
    },
  });

  return user;
}

export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user || (session.user as any).role !== "ADMIN") {
    throw new Error("Unauthorized - Admin access required");
  }
  return session.user;
}

export function isUserAdmin(role: UserRole | undefined): boolean {
  return role === "ADMIN";
}

export function isUserModerator(role: UserRole | undefined): boolean {
  return role === "MODERATOR" || role === "ADMIN";
}

export function canEditUser(userRole: UserRole, targetUserId: string, currentUserId: string): boolean {
  return isUserAdmin(userRole) || userRole === "MODERATOR" || userRole === "USER" && userRole === currentUserId;
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function getInitials(name: string | null | undefined): string {
  if (!name) return "U";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}
