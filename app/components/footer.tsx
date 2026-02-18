export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} QR-Hire. All rights reserved.
        </p>
        <p className="text-sm text-muted">
          Simple hiring for local businesses.
        </p>
      </div>
    </footer>
  );
}