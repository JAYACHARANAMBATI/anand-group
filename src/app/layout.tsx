import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anand Group - The Vision Behind Anand Group",
  description:
    "A creative powerhouse dedicated to crafting compelling narratives across ad films, events, marketing campaigns, and entertainment productions.",
  icons: {
    icon: [
      {
        url: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/302f2eb8-c880-421b-a1bb-6288ea042554/visual-edit-uploads/1764251147818-iqmwd3t68ai.jpg",
        type: "image/jpeg",
      },
    ],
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
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@100;200;300;400;500;600;700;800;900&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap"
        />
        <style>{`
        :root {
          --font-inter: 'Inter', sans-serif;
          --font-oswald: 'Oswald', sans-serif;
        }
      `}</style>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
