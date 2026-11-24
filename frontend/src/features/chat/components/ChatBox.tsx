import { useEffect, useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useAuth } from "../../auth/useAuth";
import { useChatMessages } from "../useChatMessages";
import { formatTime } from "../../../shared/utils/format";
import {
  bubbleSx,
  bubbleTimeSx,
  composerButtonSx,
  composerInputSx,
  composerSx,
  emptyThreadSx,
  threadSx,
} from "../styles";
interface ChatBoxProps {
  tripId: string;
  otherUserId?: string;
}

export default function ChatBox({ tripId, otherUserId }: ChatBoxProps) {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const [text, setText] = useState("");

  const { messages, sendMessage } = useChatMessages(tripId, otherUserId);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(text);
    setText("");
  };

  return (
    <Box>
      <Box sx={threadSx}>
        {messages.length === 0 && (
          <Typography sx={emptyThreadSx}>{t("chat.empty")}</Typography>
        )}
        {messages.map((msg) => (
          <Box key={msg._id} sx={bubbleSx(msg.sender === user?.id)}>
            {msg.content}
            {msg.createdAt && (
              <Box component="span" sx={bubbleTimeSx}>
                {formatTime(msg.createdAt, i18n.language)}
              </Box>
            )}
          </Box>
        ))}
        <div ref={bottomRef} />
      </Box>

      <Box component="form" onSubmit={handleSubmit} sx={composerSx}>
        <Box
          component="input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t("chat.placeholder")}
          sx={composerInputSx}
        />
        <Box component="button" type="submit" sx={composerButtonSx}>
          {t("chat.send")}
        </Box>
      </Box>
    </Box>
  );
}
