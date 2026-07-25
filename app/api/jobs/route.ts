import { NextResponse } from "next/server";
import { initialJobs, Job } from "@/lib/jobsStore";

// In-memory store for demo session
let jobsDB: Job[] = [...initialJobs];

export async function GET() {
  return NextResponse.json({ success: true, data: jobsDB });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newJob: Job = {
      id: Date.now().toString(),
      title: body.title,
      company: body.company,
      location: body.location,
      type: body.type || "Full-time",
      category: body.category || "General",
      salary: body.salary || "Competitive",
      description: body.description,
      requirements: body.requirements ? body.requirements.split(",") : [],
      tags: body.tags ? body.tags.split(",").map((t: string) => t.trim()) : [],
      createdAt: new Date().toISOString().split("T")[0]
    };

    jobsDB.unshift(newJob);
    return NextResponse.json({ success: true, data: newJob }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Invalid payload" }, { status: 400 });
  }
}
