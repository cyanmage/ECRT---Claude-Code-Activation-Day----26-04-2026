import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";

export const metadata: Metadata = {
  title: "AWS Claude Code Blog",
  description: "A blog about building AI-powered applications with Claude Code on AWS",
  keywords: ["AWS", "Claude Code", "AI", "Machine Learning", "Bedrock", "Development"],
  authors: [{ name: "AWS Workshop" }],
  openGraph: {
    title: "AWS Claude Code Blog",
    description: "Learn to build AI-powered applications with Claude Code on AWS",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{
          __html: `
            /* AWS Theme Variables - Inline to bypass MIME type issues with CloudFront proxy */
            :root {
              --aws-orange: #FF9900;
              --aws-dark: #232F3E;
              --aws-blue: #146EB4;
              --aws-light-gray: #F2F3F3;
              --aws-dark-gray: #545B64;
            }

            * { box-sizing: border-box; margin: 0; padding: 0; }

            body {
              font-family: ui-sans-serif, system-ui, sans-serif;
              background: #ffffff;
              color: #232F3E;
              line-height: 1.6;
              min-height: 100vh;
              display: flex;
              flex-direction: column;
            }

            .bg-aws-orange { background-color: var(--aws-orange); }
            .bg-aws-dark { background-color: var(--aws-dark); }
            .bg-aws-blue { background-color: var(--aws-blue); }
            .bg-gradient-orange { background: linear-gradient(135deg, #FF9900 0%, #ec8505 100%); }
            .text-white { color: white; }
            .text-aws-dark-gray { color: var(--aws-dark-gray); }
            .text-aws-light-gray { color: var(--aws-light-gray); }

            .container { max-width: 1200px; margin: 0 auto; }
            .mx-auto { margin-left: auto; margin-right: auto; }
            .px-4 { padding-left: 1rem; padding-right: 1rem; }
            .py-16 { padding-top: 4rem; padding-bottom: 4rem; }
            .py-20 { padding-top: 5rem; padding-bottom: 5rem; }
            .py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
            .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
            .py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
            .px-8 { padding-left: 2rem; padding-right: 2rem; }
            .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
            .p-12 { padding: 3rem; }
            .mb-16 { margin-bottom: 4rem; }
            .mb-8 { margin-bottom: 2rem; }
            .mb-6 { margin-bottom: 1.5rem; }
            .mb-4 { margin-bottom: 1rem; }
            .mt-auto { margin-top: auto; }

            .text-center { text-align: center; }
            .text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
            .text-5xl { font-size: 3rem; line-height: 1.2; }
            .text-2xl { font-size: 1.5rem; line-height: 2rem; }
            .text-xl { font-size: 1.25rem; line-height: 1.75rem; }
            .text-lg { font-size: 1.125rem; line-height: 1.75rem; }
            .text-sm { font-size: 0.875rem; line-height: 1.25rem; }
            .font-bold { font-weight: 700; }
            .font-semibold { font-weight: 600; }

            .rounded-lg { border-radius: 0.5rem; }
            .rounded-xl { border-radius: 1rem; }
            .flex-1 { flex: 1 1 0%; }
            .max-w-4xl { max-width: 56rem; }
            .gap-6 { gap: 1.5rem; }
            .flex { display: flex; }
            .flex-col { flex-direction: column; }
            .items-center { align-items: center; }
            .justify-center { justify-content: center; }

            button {
              cursor: pointer;
              border: none;
              transition: all 0.3s ease;
            }

            button.bg-aws-dark {
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            }

            button.bg-aws-dark:hover {
              background-color: var(--aws-blue);
              transform: translateY(-2px);
              box-shadow: 0 6px 12px rgba(20, 110, 180, 0.25);
            }

            button.bg-aws-dark:active {
              transform: translateY(0);
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
            }

            /* Hero Fade-In Animation */
            @keyframes heroFadeIn {
              0% {
                opacity: 0;
                transform: translateY(20px);
              }
              100% {
                opacity: 1;
                transform: translateY(0);
              }
            }

            .hero-animate {
              animation: heroFadeIn 0.8s ease-out forwards;
            }

            .hero-animate-delay-1 {
              opacity: 0;
              animation: heroFadeIn 0.8s ease-out 0.2s forwards;
            }

            .hero-animate-delay-2 {
              opacity: 0;
              animation: heroFadeIn 0.8s ease-out 0.4s forwards;
            }

            /* Header Styles */
            header nav a {
              text-decoration: none;
            }

            /* Mobile Responsiveness - Hero Section */
            @media (max-width: 767px) {
              .text-5xl { font-size: 2rem; line-height: 1.2; }
              .text-xl { font-size: 1rem; line-height: 1.5rem; }
              .py-20 { padding-top: 3rem; padding-bottom: 3rem; }
              .px-8 { padding-left: 1.5rem; padding-right: 1.5rem; }
              .py-3 { padding-top: 0.625rem; padding-bottom: 0.625rem; }

              /* Mobile header - stack logo and links */
              header nav {
                flex-direction: column;
                gap: 1rem;
                text-align: center;
              }

              header nav a:first-child {
                margin-bottom: 0.5rem;
              }
            }

            /* Accessibility: Reduced Motion */
            @media (prefers-reduced-motion: reduce) {
              .hero-animate,
              .hero-animate-delay-1,
              .hero-animate-delay-2 {
                animation: none;
                opacity: 1;
                transform: none;
              }

              button.bg-aws-dark {
                transition: background-color 0.3s ease;
              }

              button.bg-aws-dark:hover {
                transform: none;
              }
            }

            /* Post Grid */
            .post-grid {
              display: grid;
              grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
              gap: 1.5rem;
            }

            /* Post Card */
            .post-card-link {
              text-decoration: none;
              color: inherit;
              display: block;
            }

            .post-card {
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 0.5rem;
              padding: 1.5rem;
              transition: all 0.3s ease;
              height: 100%;
              display: flex;
              flex-direction: column;
            }

            .post-card:hover {
              border-color: var(--aws-orange);
              box-shadow: 0 4px 12px rgba(255, 153, 0, 0.15);
              transform: translateY(-2px);
            }

            .post-card-header-badges {
              display: flex;
              align-items: center;
              gap: 0.5rem;
              margin-bottom: 1rem;
              flex-wrap: wrap;
            }

            .post-card-category {
              display: inline-block;
              background-color: var(--aws-orange);
              color: white;
              padding: 0.25rem 0.75rem;
              border-radius: 0.25rem;
              font-size: 0.75rem;
              font-weight: 600;
              text-transform: uppercase;
              width: fit-content;
            }

            .post-card-comment-badge {
              display: inline-flex;
              align-items: center;
              gap: 0.25rem;
              background-color: var(--aws-orange);
              color: white;
              padding: 0.25rem 0.75rem;
              border-radius: 0.25rem;
              font-size: 0.75rem;
              font-weight: 600;
              width: fit-content;
              box-shadow: 0 1px 3px rgba(255, 153, 0, 0.3);
            }

            .post-card-title {
              font-size: 1.25rem;
              font-weight: 700;
              color: var(--aws-dark);
              margin-bottom: 0.75rem;
              line-height: 1.4;
            }

            .post-card-excerpt {
              color: var(--aws-dark-gray);
              font-size: 0.875rem;
              line-height: 1.6;
              margin-bottom: 1rem;
              flex-grow: 1;
            }

            .post-card-meta {
              display: flex;
              align-items: center;
              gap: 0.5rem;
              font-size: 0.75rem;
              color: var(--aws-dark-gray);
              margin-bottom: 0.75rem;
            }

            .post-card-separator {
              color: var(--aws-dark-gray);
            }

            .post-card-tags {
              display: flex;
              flex-wrap: wrap;
              gap: 0.5rem;
            }

            .post-card-tag {
              background-color: var(--aws-light-gray);
              color: var(--aws-dark-gray);
              padding: 0.25rem 0.5rem;
              border-radius: 0.25rem;
              font-size: 0.75rem;
            }

            /* Post Page */
            .post-page {
              background: white;
            }

            .post-header {
              background: var(--aws-light-gray);
              border-bottom: 3px solid var(--aws-orange);
            }

            .post-category-badge {
              display: inline-block;
              background-color: var(--aws-orange);
              color: white;
              padding: 0.375rem 1rem;
              border-radius: 0.25rem;
              font-size: 0.875rem;
              font-weight: 600;
              text-transform: uppercase;
              margin-bottom: 1.5rem;
            }

            .post-title {
              font-size: 2.5rem;
              font-weight: 700;
              color: var(--aws-dark);
              margin-bottom: 1rem;
              line-height: 1.2;
            }

            .post-meta {
              display: flex;
              align-items: center;
              gap: 0.75rem;
              font-size: 1rem;
              color: var(--aws-dark-gray);
              margin-bottom: 1rem;
            }

            .post-separator {
              color: var(--aws-dark-gray);
            }

            .post-tags {
              display: flex;
              flex-wrap: wrap;
              gap: 0.5rem;
            }

            .post-tag {
              background-color: white;
              color: var(--aws-dark-gray);
              border: 1px solid var(--aws-dark-gray);
              padding: 0.375rem 0.75rem;
              border-radius: 0.25rem;
              font-size: 0.875rem;
            }

            /* Post Content - Prose Styles */
            .prose {
              color: var(--aws-dark);
              line-height: 1.75;
            }

            .prose h1 {
              font-size: 2rem;
              font-weight: 700;
              color: var(--aws-dark);
              margin-top: 2rem;
              margin-bottom: 1rem;
            }

            .prose h2 {
              font-size: 1.5rem;
              font-weight: 700;
              color: var(--aws-dark);
              margin-top: 2rem;
              margin-bottom: 1rem;
              border-bottom: 2px solid var(--aws-light-gray);
              padding-bottom: 0.5rem;
            }

            .prose h3 {
              font-size: 1.25rem;
              font-weight: 600;
              color: var(--aws-dark);
              margin-top: 1.5rem;
              margin-bottom: 0.75rem;
            }

            .prose p {
              margin-bottom: 1.25rem;
            }

            .prose ul, .prose ol {
              margin-bottom: 1.25rem;
              padding-left: 1.5rem;
            }

            .prose li {
              margin-bottom: 0.5rem;
            }

            .prose strong {
              font-weight: 600;
              color: var(--aws-dark);
            }

            .prose code {
              background-color: var(--aws-light-gray);
              color: var(--aws-dark);
              padding: 0.125rem 0.375rem;
              border-radius: 0.25rem;
              font-size: 0.875em;
              font-family: 'Courier New', monospace;
            }

            .prose pre {
              background-color: var(--aws-dark);
              color: white;
              padding: 1rem;
              border-radius: 0.5rem;
              overflow-x: auto;
              margin-bottom: 1.25rem;
            }

            .prose pre code {
              background: none;
              color: white;
              padding: 0;
            }

            .prose a {
              color: var(--aws-blue);
              text-decoration: underline;
            }

            .prose a:hover {
              color: var(--aws-orange);
            }

            .prose blockquote {
              border-left: 4px solid var(--aws-orange);
              padding-left: 1rem;
              color: var(--aws-dark-gray);
              font-style: italic;
              margin: 1.5rem 0;
            }

            .prose table {
              width: 100%;
              border-collapse: collapse;
              margin: 1.5rem 0;
            }

            .prose th {
              background-color: var(--aws-dark);
              color: white;
              padding: 0.75rem;
              text-align: left;
              font-weight: 600;
            }

            .prose td {
              padding: 0.75rem;
              border: 1px solid var(--aws-light-gray);
            }

            .prose tr:nth-child(even) {
              background-color: var(--aws-light-gray);
            }

            /* Responsive - Post Grid */
            @media (max-width: 767px) {
              .post-grid {
                grid-template-columns: 1fr;
              }

              .post-title {
                font-size: 1.75rem;
              }

              .prose h1 {
                font-size: 1.5rem;
              }

              .prose h2 {
                font-size: 1.25rem;
              }
            }
          `
        }} />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <footer className="bg-aws-dark text-aws-light-gray py-6 mt-auto">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm">
              Built with Claude Code on AWS | Workshop Exercise
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
