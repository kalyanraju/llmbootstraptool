import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LLM Bootstrap - Generate Starter Code for LLM Development",
  description: "Generate working starter code for building and customizing LLMs. Choose from 18 ranked models, 20+ libraries, and 8 task types. Get code for text generation, fine-tuning, RAG, quantization, and more.",
  keywords: ["LLM", "Large Language Model", "GPT", "Claude", "Llama", "Fine-tuning", "RAG", "LangChain", "Transformers", "OpenAI", "Anthropic", "Code Generation", "AI", "Machine Learning"],
  authors: [{ name: "LLM Bootstrap" }],
  icons: {
    icon: "/llmbootstrap/logo.svg",
  },
  openGraph: {
    title: "LLM Bootstrap - Generate Starter Code for LLM Development",
    description: "Generate working starter code for building and customizing LLMs. Choose from 18 ranked models, 20+ libraries, and 8 task types.",
    url: "https://llmbootstrap.dev",
    siteName: "LLM Bootstrap",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LLM Bootstrap - Generate Starter Code for LLM Development",
    description: "Generate working starter code for building and customizing LLMs. Choose from 18 ranked models, 20+ libraries, and 8 task types.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
