"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";

interface Job {
  _id: string;
  title: string;
  location: string;
  payRate?: string;
  jobType: "full-time" | "part-time" | "casual" | "contract";
  status: "active" | "closed" | "draft";
  applicationCount: number;
  createdAt: string;
}

const statusStyles: Record<Job["status"], string> = {
  active: "bg-success-light text-success border-success/20",
  closed: "bg-error-light text-error border-error/20",
  draft: "bg-primary-light text-primary border-primary/20",
};

const jobTypeStyles: Record<Job["jobType"], string> = {
  "full-time": "bg-primary-light text-primary",
  "part-time": "bg-primary-light text-primary",
  casual: "bg-primary-light text-primary",
  contract: "bg-primary-light text-primary",
};

function DeleteConfirmModal({
  jobTitle,
  onConfirm,
  onCancel,
  loading,
}: {
  jobTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
        onClick={onCancel}
      />
      {/* Dialog */}
      <div className="relative w-full max-w-sm rounded-xl border border-border bg-surface p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-foreground">Delete Job Posting?</h3>
        <p className="mt-2 text-sm text-muted">
          <span className="font-medium text-foreground">{jobTitle}</span> will be
          permanently deleted. This cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted hover:text-foreground hover:border-foreground/20 disabled:opacity-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="rounded-lg bg-error px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity cursor-pointer"
          >
            {loading ? "Deleting..." : "Yes, Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [confirmJob, setConfirmJob] = useState<Job | null>(null);
  const [error, setError] = useState("");

  const fetchJobs = useCallback(async () => {
    try {
      const res = await fetch("/api/jobs");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setJobs(data);
    } catch {
      setError("Failed to load job postings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  async function handleDelete() {
    if (!confirmJob) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/jobs/${confirmJob._id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setJobs((prev) => prev.filter((j) => j._id !== confirmJob._id));
      setConfirmJob(null);
    } catch {
      setError("Failed to delete job.");
    } finally {
      setDeleting(false);
    }
  }

  if (status === "loading" || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted">Loading...</p>
      </div>
    );
  }

  const activeCount = jobs.filter((j) => j.status === "active").length;
  const totalApplications = jobs.reduce((sum, j) => sum + j.applicationCount, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      {confirmJob && (
        <DeleteConfirmModal
          jobTitle={confirmJob.title}
          onConfirm={handleDelete}
          onCancel={() => setConfirmJob(null)}
          loading={deleting}
        />
      )}
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {session?.user?.storeName}
        </h1>
        <p className="mt-1 text-muted">
          Manage your job postings and review applications.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-6">
          <p className="text-sm text-muted">Active Jobs</p>
          <p className="mt-1 text-3xl font-bold text-foreground">{activeCount}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <p className="text-sm text-muted">Total Applications</p>
          <p className="mt-1 text-3xl font-bold text-foreground">{totalApplications}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <p className="text-sm text-muted">Total Postings</p>
          <p className="mt-1 text-3xl font-bold text-foreground">{jobs.length}</p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 rounded-lg bg-error-light border border-error/20 px-4 py-3 text-sm text-error">
          {error}
        </div>
      )}

      {/* Job Postings Section */}
      <div className="rounded-xl border border-border bg-surface p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-foreground">Your Job Postings</h2>
          <Link
            href="/dashboard/create-job"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover transition-colors"
          >
            + New Job
          </Link>
        </div>

        {jobs.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 text-5xl">📋</div>
            <h3 className="text-lg font-medium text-foreground">No job postings yet</h3>
            <p className="mt-1 max-w-sm text-sm text-muted">
              Create your first job posting to generate a printable QR flyer that
              job seekers can scan to apply.
            </p>
            <Link
              href="/dashboard/create-job"
              className="mt-6 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-hover transition-colors"
            >
              Create Your First Job
            </Link>
          </div>
        ) : (
          /* Job List */
          <div className="divide-y divide-border">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                {/* Left — job info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground truncate">{job.title}</h3>
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyles[job.status]}`}
                    >
                      {job.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                    <span>📍 {job.location}</span>
                    {job.payRate && <span>💰 {job.payRate}</span>}
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-medium capitalize ${jobTypeStyles[job.jobType]}`}
                    >
                      {job.jobType}
                    </span>
                    <span>{job.applicationCount} application{job.applicationCount !== 1 ? "s" : ""}</span>
                  </div>
                </div>

                {/* Right — actions */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setConfirmJob(job)}
                    className="rounded-lg border border-error/30 px-3 py-1.5 text-xs font-medium text-error hover:bg-error-light transition-colors cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
