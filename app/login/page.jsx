"use client";

import { useState } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";

export default function LoginPage() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });

      if (!response.ok) {
        const result = await response.json();
        setError(result.error || "Login gagal. Silakan coba lagi.");
        setPin("");
        return;
      }

      window.location.replace("/");
    } catch (requestError) {
      console.error("Permintaan login RexaPOS gagal.", requestError);
      setError("Tidak dapat menghubungi server. Periksa koneksi lalu coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="pin-screen">
      <form className="pin-card" onSubmit={handleSubmit}>
        <span className="pin-emblem">
          <LockKeyhole size={21} />
        </span>
        <p className="page-kicker">Rexa Cafe</p>
        <h1>Masuk ke kasir</h1>
        <p className="pin-description">
          Masukkan PIN untuk membuka sistem kasir.
        </p>
        <label className="modal-label">
          PIN akses
          <input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            pattern="[0-9]{6}"
            maxLength={6}
            value={pin}
            onChange={(event) => {
              setPin(event.target.value.replace(/\D/g, "").slice(0, 6));
              setError("");
            }}
            aria-describedby={error ? "pin-error" : undefined}
            autoFocus
            required
          />
        </label>
        {error && (
          <p className="pin-error" id="pin-error" role="alert">
            {error}
          </p>
        )}
        <button
          className="primary-action pin-submit"
          type="submit"
          disabled={pin.length !== 6 || isSubmitting}
        >
          {isSubmitting ? "Memverifikasi..." : "Buka kasir"}
          <ArrowRight size={16} />
        </button>
      </form>
    </main>
  );
}
