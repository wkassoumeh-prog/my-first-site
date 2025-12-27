'use client';

import React, { useState } from "react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactSection: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const validate = () => {
    const newErrors: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) newErrors.name = "Name is required.";
    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!emailRegex.test(email)) newErrors.email = "Email is invalid.";
    if (!message.trim()) newErrors.message = "Message is required.";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
    } else {
      setSuccess(false);
    }
  };

  return (
    <section className="max-w-md mx-auto mt-12 mb-16 p-8 bg-white rounded shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-4">
          <label className="block mb-1 font-medium" htmlFor="name">Name</label>
          <input
            id="name"
            className={`w-full border rounded px-3 py-2 ${errors.name ? "border-red-500" : "border-gray-300"}`}
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-medium" htmlFor="email">Email</label>
          <input
            id="email"
            className={`w-full border rounded px-3 py-2 ${errors.email ? "border-red-500" : "border-gray-300"}`}
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          {errors.email && <div className="text-red-500 text-sm mt-1">{errors.email}</div>}
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-medium" htmlFor="message">Message</label>
          <textarea
            id="message"
            className={`w-full border rounded px-3 py-2 ${errors.message ? "border-red-500" : "border-gray-300"}`}
            rows={4}
            value={message}
            onChange={e => setMessage(e.target.value)}
          ></textarea>
          {errors.message && <div className="text-red-500 text-sm mt-1">{errors.message}</div>}
        </div>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          type="submit"
        >
          Send Message
        </button>
      </form>
      {success && (
        <div className="mt-4 text-green-600 font-medium">
          Your message has been sent!
        </div>
      )}
    </section>
  );
};

export default ContactSection;