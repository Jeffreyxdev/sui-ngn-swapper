import React, { useState } from "react";
import { db, collection, addDoc } from "../Firebase";

function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "waitlist"), {
        email,
        name,
        createdAt: new Date(),
      });
      setStatus("✅ You’re on the waitlist! Check your email.");
      setEmail("");
      setName("");
    } catch (error) {
      console.error("Error adding to waitlist:", error);
      setStatus("❌ Something went wrong. Please try again.");
    }
    
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 max-w-md mx-auto">
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 w-full mb-2"
        required
      />
      <input
        type="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 w-full mb-2"
        required
      />
      <button
        type="submit"
        className="bg-[#8F3F90] text-white p-2 w-full rounded"
      >
        Join Waitlist
      </button>
      {status && <p className="mt-2">{status}</p>}
    </form>
  );
}

export default WaitlistForm;
