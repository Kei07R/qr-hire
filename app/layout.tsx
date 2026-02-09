export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <nav>This navbar appears on EVERY page</nav>
        {children}  {/* Your actual page content goes here */}
        <footer>This footer appears on EVERY page</footer>
      </body>
    </html>
  )
}