# DevHire - Full-Stack AI-Powered Job Board Platform

Developed as part of the technical assessment for **Globalco Dev** (Software Developer - Onsite, Hyderabad).

## 🚀 Key Features
1. **Interactive Job Listings & Filtering:** Dynamic search by title, location, category, or skills.
2. **AI Job Matcher & Cover Letter Generator:** Automated candidate score matching and tailored application draft creation via AI endpoints (`/api/ai-match`).
3. **Job Posting Workflow:** Full form submission pipeline (`/post-job`) connected to Next.js API Routes (`/api/jobs`).
4. **CI/CD Automation:** Fully automated GitHub Actions workflow (`.github/workflows/deploy.yml`) testing and deploying to Vercel on push to `main`.

## 🛠️ Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Lucide Icons
- **CI/CD:** GitHub Actions -> Vercel Deployment

## 💻 Local Quickstart
```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
