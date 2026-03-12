"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CreateJobPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    payRate: "",
    jobType: "full-time",
    status: "active",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to create job.");
        return;
      }

      router.push("/dashboard");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-input-border bg-surface px-4 py-2.5 text-foreground placeholder:text-muted/60 focus:border-input-focus focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors";

  const labelClass = "block text-sm font-medium text-foreground";

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/dashboard"
          className="text-sm text-muted hover:text-foreground transition-colors"
        >
          ← Back to Dashboard
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-foreground">Create a Job Posting</h1>
        <p className="mt-1 text-muted">Fill in the details below to generate your QR flyer.</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-border bg-surface p-8 space-y-6"
      >
        {/* Error */}
        {error && (
          <div className="rounded-lg bg-error-light border border-error/20 px-4 py-3 text-sm text-error">
            {error}
          </div>
        )}

        {/* Title */}
        <div className="space-y-1.5">
          <label htmlFor="title" className={labelClass}>
            Job Title <span className="text-error">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            placeholder="e.g. Barista, Retail Assistant"
            value={form.title}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label htmlFor="description" className={labelClass}>
            Description <span className="text-error">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            placeholder="Describe the role, responsibilities, and what you're looking for..."
            value={form.description}
            onChange={handleChange}
            className={`${inputClass} resize-none`}
          />
        </div>

        {/* Location */}
        <div className="space-y-1.5">
          <label htmlFor="location" className={labelClass}>
            Location <span className="text-error">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            placeholder="e.g. Melbourne CBD, Sydney 2000"
            value={form.location}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Pay Rate + Job Type — side by side */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="payRate" className={labelClass}>
              Pay Rate <span className="text-muted font-normal">(optional)</span>
            </label>
            <input
              id="payRate"
              name="payRate"
              type="text"
              placeholder="e.g. $25/hr, $55k–$65k"
              value={form.payRate}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="jobType" className={labelClass}>
              Job Type
            </label>
            <select
              id="jobType"
              name="jobType"
              value={form.jobType}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="casual">Casual</option>
              <option value="contract">Contract</option>
            </select>
          </div>
        </div>

        {/* Status */}
        <div className="space-y-1.5">
          <label htmlFor="status" className={labelClass}>
            Status
          </label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="active">Active — visible to applicants</option>
            <option value="draft">Draft — save without publishing</option>
            <option value="closed">Closed — no longer accepting</option>
          </select>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Link
            href="/dashboard"
            className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted hover:text-foreground hover:border-foreground/20 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-hover focus:ring-2 focus:ring-primary/20 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {loading ? "Creating..." : "Create Job"}
          </button>
        </div>
      </form>
    </div>
  );
}
