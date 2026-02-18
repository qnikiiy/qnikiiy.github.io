import "../globals.css"


interface LayoutProps {
  children: React.ReactNode;
}



export default function ArtLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <body >
        {children}
      </body>
  );
}
