import "../globals.css"




export default function ComicsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <body>
        {children}
      </body>
  );
}
