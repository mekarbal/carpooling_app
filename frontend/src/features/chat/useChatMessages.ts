import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../../shared/api/client";
import { useSocket } from "../../shared/hooks/useSocket";
import { SOCKET_EVENTS } from "../../shared/constants/socketEvents";

export interface ChatMessage {
  _id: string;
  trip: string;
  sender: string;
  recipient: string;
  content: string;
  createdAt: string;
}

export function useChatMessages(tripId?: string, otherUserId?: string) {
  const socket = useSocket();
  const [liveMessages, setLiveMessages] = useState<ChatMessage[]>([]);

  const { data: history = [], isLoading } = useQuery<ChatMessage[]>({
    queryKey: ["messages", tripId, otherUserId],
    queryFn: () =>
      api.get(`/messages/${tripId}/${otherUserId}`).then((res) => res.data),
    enabled: Boolean(tripId && otherUserId),
  });

  useEffect(() => {
    setLiveMessages([]);
  }, [tripId, otherUserId]);

  useEffect(() => {
    if (!socket) return;

    const onNewMessage = (msg: ChatMessage) => {
      if (msg.sender === otherUserId) setLiveMessages((prev) => [...prev, msg]);
    };

    const onMessageSent = (msg: ChatMessage) =>
      setLiveMessages((prev) => [...prev, msg]);

    socket.on(SOCKET_EVENTS.NEW_MESSAGE, onNewMessage);
    socket.on(SOCKET_EVENTS.MESSAGE_SENT, onMessageSent);

    return () => {
      socket.off(SOCKET_EVENTS.NEW_MESSAGE, onNewMessage);
      socket.off(SOCKET_EVENTS.MESSAGE_SENT, onMessageSent);
    };
  }, [socket, otherUserId]);

  const sendMessage = (content: string) => {
    if (!socket || !content.trim()) return;

    socket.emit(SOCKET_EVENTS.SEND_MESSAGE, {
      tripId,
      recipientId: otherUserId,
      content,
    });
  };

  return {
    messages: [...history, ...liveMessages],
    isLoading,
    sendMessage,
  };
}
