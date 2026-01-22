"use client";

export function TestButton() {
  const handleClick = async () => {
    console.log("=== BUTTON CLICKED ===");
    console.log("Fetching /api/test...");

    try {
      const response = await fetch("/api/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ test: "data", timestamp: Date.now() }),
      });

      console.log("Response received!");
      console.log("Status:", response.status);
      const data = await response.json();
      console.log("Data:", data);
      alert(`Success! Response: ${JSON.stringify(data)}`);
    } catch (error) {
      console.error("Error:", error);
      alert(`Error: ${error instanceof Error ? error.message : String(error)}`);
    }
  };

  return (
    <button
      onClick={handleClick}
      style={{
        padding: "1rem 2rem",
        fontSize: "1rem",
        backgroundColor: "#0070f3",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      Test POST Request
    </button>
  );
}
