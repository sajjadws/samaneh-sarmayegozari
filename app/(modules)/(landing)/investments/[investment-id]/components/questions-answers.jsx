"use client";

import { useEffect, useState } from "react";
import { IconSend } from "@tabler/icons-react";
import { Textarea } from "@/miz/themes/react/textarea/textarea";
import { Button, toast } from "@/miz/themes/react";
import { createProjectMessage } from "../actions/create-project-message";
import { formatDate } from "@/lib/helpers/format-date";

const MAX_REPLY_DEPTH = 2;

const getUserName = (user) => {
  if (!user) return "کاربر";

  const fullName = [user.firstName, user.lastName]
    .filter(Boolean)
    .join(" ");

  return fullName || user.fullName || user.name || user.username || "کاربر";
};

// اضافه کردن پاسخ به پیام موردنظر در درخت پیام‌ها
const appendReplyToTree = (messages, parentId, reply) => {
  return messages.map((item) => {
    if (item.id === parentId) {
      return {
        ...item,
        replies: [...(item.replies || []), reply],
      };
    }

    if (item.replies?.length) {
      return {
        ...item,
        replies: appendReplyToTree(item.replies, parentId, reply),
      };
    }

    return item;
  });
};

// نمایش هر پیام و پاسخ‌های آن
function MessageItem({
  item,
  depth,
  projectId,
  currentUserId,
  onReplyCreated,
}) {
  const [reply, setReply] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canReply = Boolean(currentUserId) && depth < MAX_REPLY_DEPTH;

  const handleReplySubmit = async (e) => {
    e.preventDefault();

    const content = reply.trim();

    if (!content || isSubmitting || !canReply) return;

    setIsSubmitting(true);

    try {
      const res = await createProjectMessage({
        projectId,
        parentId: item.id,
        content,
      });

      if (!res?.ok) {
        toast.add({
          title: res?.message || "خطا در ثبت پاسخ",
        });

        return;
      }

      onReplyCreated(item.id, res.data);
      setReply("");

      toast.add({
        title: res.message || "پاسخ با موفقیت ثبت شد.",
      });
    } catch (error) {
      console.error("Create reply error:", error);

      toast.add({
        title: "خطا در ارسال پاسخ",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={
        depth === 0
          ? "questions-answers-item card shadow-light bg-specific-color d-flex flex-column gap-4 p-4"
          : "questions-answers-reply d-flex flex-column bg-on-primary-color radius-all-small gap-4 p-4"
      }
    >
      {/* اطلاعات نویسنده */}
      <div className="questions-answers-item-header d-flex align-items-center justify-content-space-between gap-3">
        <span className="font-weight-medium txt-size-normal">
          {getUserName(item.user)}
        </span>

        <span className="secondary-text-color">
          تاریخ: {formatDate(item.createdAt)}
        </span>
      </div>

      {/* متن پیام */}
      <p className="questions-answers-item-text text-color font-weight-medium txt-size-normal">
        {item.content}
      </p>

      {/* پاسخ‌های این پیام */}
      {item.replies?.length > 0 && (
        <div className="questions-answers-replies d-flex flex-column gap-3">
          {item.replies.map((replyItem) => (
            <MessageItem
              key={replyItem.id}
              item={replyItem}
              depth={depth + 1}
              projectId={projectId}
              currentUserId={currentUserId}
              onReplyCreated={onReplyCreated}
            />
          ))}
        </div>
      )}

      {/* فرم پاسخ */}
      {canReply && (
        <form
          onSubmit={handleReplySubmit}
          className="questions-answers-response d-flex flex-column gap-3"
        >
          <Textarea
            className="questions-answers-input"
            placeholder="پاسخ خود را بنویسید..."
            value={reply}
            onChange={(e) => setReply(e.target.value)}
          />

          <div className="questions-answers-actions d-flex align-self-end">
            <Button
              type="submit"
              className="questions-answers-submit"
              disabled={!reply.trim() || isSubmitting}
            >
              <span>
                {isSubmitting ? "در حال ارسال..." : "ارسال پاسخ"}
              </span>

              <IconSend size={21} stroke={1.8} />
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function QuestionsAnswers({
  projectId,
  project,
  currentUserId,
}) {
  const [content, setContent] = useState("");
  const [questions, setQuestions] = useState(
    project?.projectMessages || []
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setQuestions(project?.projectMessages || []);
  }, [project?.projectMessages]);

  // ثبت پیام اصلی
  const handleSubmit = async (e) => {
    e.preventDefault();

    const messageContent = content.trim();

    if (!messageContent || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const res = await createProjectMessage({
        projectId,
        content: messageContent,
      });

      if (!res?.ok) {
        toast.add({
          title: res?.message || "خطا در ثبت پیام",
        });

        return;
      }

      setQuestions((prev) => [res.data, ...prev]);
      setContent("");

      toast.add({
        title: res.message || "پیام با موفقیت ثبت شد.",
      });
    } catch (error) {
      console.error("Create project message error:", error);

      toast.add({
        title: "خطا در ارسال پیام",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // به‌روزرسانی درخت پیام‌ها پس از ثبت پاسخ
  const handleReplyCreated = (parentId, reply) => {
    setQuestions((prev) =>
      appendReplyToTree(prev, parentId, reply)
    );
  };

  return (
    <div className="questions-answers d-flex flex-column gap-6" dir="rtl">
      <h2 className="questions-answers-title primary-color font-weight-bold">
        پرسش و پاسخ
      </h2>

      {currentUserId ? (
        <div className="questions-answers-card card shadow-light bg-specific-color d-flex flex-column gap-5 px-4 py-12">
          <div className="questions-answers-header d-flex flex-column gap-2">
            <p className="primary-color font-weight-bold txt-size-mid-title">
              پیام خود را بنویسید.
            </p>

            <p className="secondary-text-color font-weight-medium txt-size-title">
              پرسش یا نظر خود را درباره جزئیات، شرایط یا روند سرمایه‌گذاری
              در این طرح ثبت کنید.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
            <Textarea
              className="questions-answers-input"
              placeholder="پیام خود را بنویسید..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <div className="questions-answers-actions d-flex align-self-end">
              <Button
                type="submit"
                className="questions-answers-submit"
                disabled={!content.trim() || isSubmitting}
              >
                <span>
                  {isSubmitting ? "در حال ارسال..." : "ارسال"}
                </span>

                <IconSend size={21} stroke={1.8} />
              </Button>
            </div>
          </form>
        </div>
      ) : (
        <p className="secondary-text-color font-weight-medium txt-size-normal">
          برای ثبت پیام یا پاسخ، ابتدا وارد حساب کاربری شوید.
        </p>
      )}

      {/* فهرست پیام‌ها */}
      {questions.length > 0 ? (
        <div className="questions-answers-list d-flex flex-column gap-4">
          {questions.map((item) => (
            <MessageItem
              key={item.id}
              item={item}
              depth={0}
              projectId={projectId}
              currentUserId={currentUserId}
              onReplyCreated={handleReplyCreated}
            />
          ))}
        </div>
      ) : (
        <div className="questions-answers-empty card bg-specific-color radius-all-medium p-5 text-center">
          <p className="secondary-text-color font-weight-medium txt-size-normal">
            هنوز پیامی برای این طرح ثبت نشده است.
          </p>
        </div>
      )}
    </div>
  );
}