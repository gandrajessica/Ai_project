import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { jobTitle, jobDescription, userSkills } = await request.json();

    // AI Simulation logic for instant analysis
    const score = Math.floor(Math.random() * 20) + 80; // 80% to 99% match
    const summary = `Based on your profile matching '${jobTitle}', you have strong synergy in modern JavaScript/TypeScript and cloud workflows. Highlight your hands-on experience with Next.js, CI/CD automation, and AI tool integration.`;

    const generatedCoverLetter = `Dear Hiring Team at ${jobTitle.split("at")[1] || "Globalco"},

I am excited to apply for the ${jobTitle} position. With my background in full-stack web development and AI-assisted engineering practices, I am confident in my ability to immediately deliver business value.

Key strengths I bring:
- Proficiency in Next.js, TypeScript, and modern frontend styling.
- Experience writing automated CI/CD pipelines for zero-downtime deployment.
- Passion for leveraging AI tools to optimize execution speed and code quality.

Thank you for your time and consideration.

Best regards,
Applicant`;

    return NextResponse.json({
      success: true,
      matchScore: `${score}%`,
      aiAnalysis: summary,
      coverLetter: generatedCoverLetter
    });
  } catch (err) {
    return NextResponse.json({ success: false, message: "Failed to run AI analysis" }, { status: 500 });
  }
}
