"use client";

import { useState } from "react";
import { Message } from "@/types";
import RoundButton from "../buttons/RoundButton";
import TextInput from "../inputs/TextInput";
import styles from "./Chat.module.css";
import { faPaperPlane, faSpinner } from "@fortawesome/free-solid-svg-icons";

type FastMessages = {
  context: "EN_ROUTE" | "ON_SCENE" | "HOSPITAL_REQUEST" | "ON_HOSPITAL";
  messages: string[];
};

interface ChatProps {
  senderId: number;
  receiverId: number;
  messages: Message[];
  fastMessages?: FastMessages[];
  context?: "EN_ROUTE" | "ON_SCENE" | "HOSPITAL_REQUEST" | "ON_HOSPITAL";
  onSendMessage: (content: string) => Promise<void>;
}

export default function Chat({
  senderId,
  receiverId,
  messages,
  fastMessages = [],
  context,
  onSendMessage,
}: ChatProps) {
  const [content, setContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSendMessage = async (
    event: React.SubmitEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!content.trim() || isLoading) return;

    setIsLoading(true);

    try {
      await onSendMessage(content.trim());
      setContent("");
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al enviar el mensaje",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.messagesContainer}>
        {messages.map((message) => (
          <div key={message.id} className={styles.message}>
            <div
              className={`${
                message.senderId === senderId
                  ? styles.sentMessage
                  : styles.receivedMessage
              }`}
            >
              {message.content}
            </div>
            <div
              className={
                styles.messageStatus +
                " " +
                `${
                  message.senderId === senderId
                    ? styles.sentAlign
                    : styles.receivedAlign
                }`
              }
            >
              {message.status}
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSendMessage}>
        <div>
          {context && fastMessages.length > 0 && (
            <div className={styles.fastMessagesContainer}>
              {fastMessages
                .filter((fm) => fm.context === context)
                .map((fm) =>
                  fm.messages.map((msg, index) => (
                    <button
                      key={index}
                      type="button"
                      className={styles.fastMessageButton}
                      onClick={() => setContent(msg)}
                    >
                      {msg}
                    </button>
                  )),
                )}
            </div>
          )}
        </div>
        <div className={styles.inputContainer}>
          <div className={styles.textInput}>
            <TextInput
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <div className={styles.sendButton}>
            <RoundButton
              type="submit"
              disabled={isLoading || !content.trim()}
              icon={isLoading ? faSpinner : faPaperPlane}
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export type { FastMessages };
