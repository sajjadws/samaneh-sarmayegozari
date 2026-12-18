"use client";

import { useState } from "react";
import { IconSend } from "@tabler/icons-react";
import { Textarea } from "@/miz/themes/react/textarea/textarea";
import { Button } from "@/miz/themes/react";

const initialQuestions = [
  {
    id: 1,
    username: "نام کاربر",
    questionDate: "1405/01/01",
    question: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ؟",
    answer: {
      username: "نام مسئول طرح",
      date: "1405/01/01",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ.",
    },
  },
];

export default function QuestionsAnswers() {
  const [question, setQuestion] = useState("");
  const [questions, setQuestions] = useState(initialQuestions);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!question.trim()) return;

    setQuestions((prev) => [
      ...prev,
      {
        id: Date.now(),
        username: "نام کاربر",
        questionDate: "1405/01/01",
        question: question.trim(),
        answer: null,
      },
    ]);

    setQuestion("");
  };

  return (
    <div className="questions-answers d-flex flex-column gap-6" dir="rtl">
      <h2 className="questions-answers-title primary-color font-weight-bold">پرسش و پاسخ</h2>

      <div className="questions-answers-card card shadow-light bg-specific-color d-flex flex-column gap-5 px-4 py-12">
        <div className="questions-answers-header d-flex flex-column gap-2">
          <p className="primary-color font-weight-bold txt-size-mid-title">پرسش خود را بنویسید.</p>

          <p className="secondary-text-color font-weight-medium txt-size-title">
            پرسش خود را درباره جزئیات، شرایط یا روند سرمایه‌گذاری در این طرح ثبت کنید.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
          <Textarea
            className="questions-answers-input"
            placeholder="پرسش خود را بنویسید..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <div className="questions-answers-actions d-flex align-self-end">
            <Button type="submit" className="questions-answers-submit" disabled={!question.trim()}>
              <span>ارسال</span>
              <IconSend size={21} stroke={1.8} />
            </Button>
          </div>
        </form>
      </div>

      {questions.length > 0 && (
        <div className="questions-answers-list d-flex flex-column gap-4">
          {questions.map((item) => (
            <div
              className="questions-answers-item card shadow-light bg-specific-color d-flex flex-column gap-4 p-4"
              key={item.id}
            >
              <div className="questions-answers-item-header d-flex align-items-center justify-content-space-between gap-3">
                <span className="font-weight-medium txt-size-normal">{item.username}</span>

                <span className="secondary-text-color">تاریخ: {item.questionDate}</span>
              </div>

              <p className="questions-answers-item-text text-color font-weight-medium txt-size-normal">
                {item.question}
              </p>

              {item.answer && (
                <div className="questions-answers-reply d-flex flex-column bg-on-primary-color radius-all-small gap-4 p-4">
                  <div className="questions-answers-item-header d-flex align-items-center justify-content-space-between gap-3">
                    <span className="text-color font-weight-medium txt-size-normal">{item.answer.username}</span>

                    <span className="secondary-text-color">تاریخ پاسخ: {item.answer.date}</span>
                  </div>

                  <p className="questions-answers-item-text text-color font-weight-medium txt-size-normal">
                    {item.answer.text}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
