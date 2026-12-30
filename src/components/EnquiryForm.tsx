"use client";

import { useState } from "react";

type Props = {
  divisionName?: string;
  subjectDefault?: string;
  buttonText?: string;
};

export default function EnquiryForm({
  divisionName,
  subjectDefault = "General Enquiry",
  buttonText = "Submit Application / Enquiry",
}: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(subjectDefault);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject,
          message,
          division: divisionName || "General",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to send.");
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setPhone("");
      setSubject(subjectDefault);
      setMessage("");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label className="label">Full name *</label>
        <input
          className="input"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
        />
      </div>

      <div className="field">
        <label className="label">Email *</label>
        <input
          className="input"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@organisation.com"
        />
      </div>

      <div className="field">
        <label className="label">Phone (optional)</label>
        <input
          className="input"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+254 ..."
        />
      </div>

      <div className="field">
        <label className="label">Subject / Service</label>
        <input
          className="input"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={
            divisionName
              ? `Enquiry for ${divisionName}`
              : "Subject of your enquiry"
          }
        />
      </div>

      <div className="field">
        <label className="label">Message / Application details *</label>
        <textarea
          className="textarea"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            divisionName
              ? `Tell us what you need from ${divisionName}`
              : "Write your message or application details"
          }
        />
      </div>

      {status === "sent" && (
        <p
          style={{
            background: "#dcfce7",
            color: "#166534",
            padding: "12px 14px",
            borderRadius: 10,
            fontWeight: 600,
            fontSize: "0.9rem",
          }}
        >
          ✓ Your submission has been sent. Thank you!
        </p>
      )}

      {status === "error" && (
        <p
          style={{
            background: "#fee2e2",
            color: "#991b1b",
            padding: "12px 14px",
            borderRadius: 10,
            fontWeight: 600,
            fontSize: "0.9rem",
          }}
        >
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="hero-btn hero-btn--gold"
        style={{ cursor: status === "sending" ? "wait" : "pointer" }}
      >
        {status === "sending" ? "Sending..." : buttonText}
      </button>
    </form>
  );
}