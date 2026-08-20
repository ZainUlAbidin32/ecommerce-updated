"use client";

import { db } from "@/lib/firebase";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from "firebase/firestore";

export const createConversation = async (
  conversationId: string,
  participants: string[],
) => {
  await setDoc(
    doc(db, "conversations", conversationId),
    {
      participants,
      updatedAt: serverTimestamp(),
      lastMessage: "",
    },
    {
      merge: true,
    },
  );
};

export const sendMessage = async (
  conversationId: string,
  senderId: string,
  participants: string[],
  text: string,
) => {
  await createConversation(conversationId, participants);

  await addDoc(collection(db, "conversations", conversationId, "messages"), {
    senderId,
    text,
    readBy: [senderId],
    createdAt: serverTimestamp(),
  });

  await setDoc(
    doc(db, "conversations", conversationId),
    {
      lastMessage: text,
      updatedAt: serverTimestamp(),
    },
    {
      merge: true,
    },
  );
};

export const subscribeToMessages = (
  conversationId: string,
  callback: (messages: any[]) => void,
) => {
  const q = query(
    collection(db, "conversations", conversationId, "messages"),
    orderBy("createdAt", "asc"),
  );

  return onSnapshot(q, (snapshot) => {
    callback(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })),
    );
  });
};

export const markMessagesAsRead = async (
  conversationId: string,
  userId: string,
) => {
  const snapshot = await getDocs(
    collection(
      db,
      "conversations",
      conversationId,
      "messages",
    ),
  );

  await Promise.all(
    snapshot.docs.map(async (messageDoc) => {
      const data = messageDoc.data();

      const readBy = data.readBy || [];

      if (!readBy.includes(userId)) {
        await updateDoc(messageDoc.ref, {
          readBy: [...readBy, userId],
        });
      }
    }),
  );
};

export const getUnreadCount = async (
  conversationId: string,
  userId: string,
) => {
  const snapshot = await getDocs(
    collection(
      db,
      "conversations",
      conversationId,
      "messages",
    ),
  );

  return snapshot.docs.filter((messageDoc) => {
    const data = messageDoc.data();

    return (
      data.senderId !== userId &&
      !(data.readBy || []).includes(userId)
    );
  }).length;
};

export const getAdminConversations = async () => {
  const q = query(
    collection(db, "conversations"),
    where("participants", "array-contains", "admin"),
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const getUnreadCountFromMessages = (
  messages: any[],
  userId: string,
) => {
  return messages.filter(
    (message) =>
      message.senderId !== userId &&
      !(message.readBy || []).includes(userId),
  ).length;
};
