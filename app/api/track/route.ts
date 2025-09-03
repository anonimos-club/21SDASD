import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const trackingData = await request.json()

    // Log tracking data (replace with your actual tracking service)
    console.log("[v0] Tracking data received:", {
      event: trackingData.event,
      timestamp: new Date(trackingData.timestamp).toISOString(),
      utm_source: trackingData.utm_source,
      utm_campaign: trackingData.utm_campaign,
      click_id: trackingData.click_id,
      url: trackingData.url,
    })

    // Here you can send data to your analytics service
    // Example: await sendToAnalytics(trackingData)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Tracking error:", error)
    return NextResponse.json({ error: "Tracking failed" }, { status: 500 })
  }
}
