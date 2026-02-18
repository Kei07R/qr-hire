"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted">Loading...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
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
          <p className="mt-1 text-3xl font-bold text-foreground">0</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <p className="text-sm text-muted">Total Applications</p>
          <p className="mt-1 text-3xl font-bold text-foreground">0</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <p className="text-sm text-muted">Flyers Generated</p>
          <p className="mt-1 text-3xl font-bold text-foreground">0</p>
        </div>
      </div>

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

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 text-5xl">📋</div>
          <h3 className="text-lg font-medium text-foreground">No job postings yet</h3>
          <p className="mt-1 max-w-sm text-sm text-muted">
            Create your first job posting to generate a printable QR flyer that job seekers can scan to apply.
          </p>
          <Link
            href="/dashboard/create-job"
            className="mt-6 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-hover transition-colors"
          >
            Create Your First Job
          </Link>
        </div>
      </div>
    </div>
  );
}