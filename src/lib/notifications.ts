import "server-only";
import { prisma } from "@/lib/prisma";

type CreateNotificationInput = {
  userId: string;
  title: string;
  message: string;
  link?: string | null;
};

function validateNotification(input: CreateNotificationInput) {
  const title = input.title.trim();
  const message = input.message.trim();

  if (!input.userId.trim()) {
    throw new Error("Notification userId is required.");
  }

  if (!title || title.length > 150) {
    throw new Error("Notification title must be 1–150 characters.");
  }

  if (!message || message.length > 1000) {
    throw new Error("Notification message must be 1–1000 characters.");
  }

  const link = input.link?.trim() || null;

  if (link && (!link.startsWith("/") || link.startsWith("//"))) {
    throw new Error("Notification link must be an internal path.");
  }

  return {
    userId: input.userId,
    title,
    message,
    link,
  };
}

// Send a notification to one student.
export async function createNotification(
  input: CreateNotificationInput
) {
  const data = validateNotification(input);

  return prisma.notification.create({
    data,
  });
}

// Send the same notification to multiple students.
export async function createNotifications(
  userIds: string[],
  notification: Omit<CreateNotificationInput, "userId">
) {
  const uniqueUserIds = [...new Set(userIds)].filter(
    (id) => typeof id === "string" && id.trim().length > 0
  );

  if (uniqueUserIds.length === 0) {
    return { count: 0 };
  }

  const validated = validateNotification({
    userId: uniqueUserIds[0],
    ...notification,
  });

  return prisma.notification.createMany({
    data: uniqueUserIds.map((userId) => ({
      ...validated,
      userId,
    })),
  });
}
