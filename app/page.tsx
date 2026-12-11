// The resume is temporarily offline. The original page is preserved, unrouted,
// at app/_resume/page.tsx (underscore folders are private in the App Router).
// To restore: revert this commit.
export const metadata = {
  title: "Unavailable",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main style={{ maxWidth: "40rem", margin: "20vh auto", padding: "0 1.5rem", textAlign: "center" }}>
      <p>Sorry, this is no longer publicly available.</p>
    </main>
  );
}
