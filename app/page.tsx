import { TestButton } from "./test-button";

export default function Home() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Next.js 16 Turbopack POST Bug Reproduction</h1>
      <p>Click the button below to trigger a POST request to /api/test</p>
      <p>Expected: Server logs show "POST /api/test 200 in XXms"</p>
      <p>Actual: Request hangs indefinitely, never reaches server</p>
      <br />
      <TestButton />
      <br />
      <p>Open browser console and server terminal to observe the bug.</p>
    </main>
  );
}
