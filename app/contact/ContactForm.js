"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Pop from "../components/Pop";
import Reveal from "../components/Reveal";
import ShinyButton from "../components/ShinyButton";
import { EMAILJS } from "./config";
import styles from "./page.module.css";

const isConfigured =
  EMAILJS.serviceId !== "YOUR_SERVICE_ID" &&
  EMAILJS.templateId !== "YOUR_TEMPLATE_ID" &&
  EMAILJS.publicKey !== "YOUR_PUBLIC_KEY";

export default function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isConfigured) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        formRef.current,
        { publicKey: EMAILJS.publicKey }
      );
      setStatus("success");
      formRef.current.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form ref={formRef} className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <Reveal whenVisible from="center" stagger={0.05}>
          <label htmlFor="from_name" className={styles.label}>
            Name
          </label>
        </Reveal>
        <Reveal whenVisible from="center" stagger={0.05}>
          <input
            id="from_name"
            name="from_name"
            type="text"
            required
            className={styles.input}
            placeholder="Your name"
          />
        </Reveal>
      </div>

      <div className={styles.field}>
        <Reveal whenVisible from="center" stagger={0.05}>
          <label htmlFor="reply_to" className={styles.label}>
            Email
          </label>
        </Reveal>
        <Reveal whenVisible from="center" stagger={0.05}>
          <input
            id="reply_to"
            name="reply_to"
            type="email"
            required
            className={styles.input}
            placeholder="you@example.com"
          />
        </Reveal>
      </div>

      <div className={styles.field}>
        <Reveal whenVisible from="center" stagger={0.05}>
          <label htmlFor="message" className={styles.label}>
            Message
          </label>
        </Reveal>
        <Reveal whenVisible from="center" stagger={0.05}>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className={styles.textarea}
            placeholder="Write your message here…"
          />
        </Reveal>
      </div>

      <Pop whenVisible stagger={0.05} className={styles.submitPop}>
        <ShinyButton
          type="submit"
          className={styles.submit}
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : "Send"}
        </ShinyButton>
      </Pop>

      {status === "success" && (
        <p className={styles.success}>Thanks! Your message has been sent.</p>
      )}
      {status === "error" && (
        <p className={styles.error}>
          {isConfigured
            ? "Something went wrong. Please try again, or email me directly."
            : "The contact form isn't configured yet — please use the links above."}
        </p>
      )}
    </form>
  );
}
