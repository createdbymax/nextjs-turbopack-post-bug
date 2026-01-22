import { NextResponse } from "next/server";

export async function POST(request: Request) {
  console.log("=== API ROUTE HIT ===");
  console.log("Time:", new Date().toISOString());
  
  const body = await request.json();
  console.log("Received body:", body);

  return NextResponse.json({ 
    success: true, 
    message: "POST request received successfully",
    receivedData: body,
    serverTime: new Date().toISOString()
  });
}
