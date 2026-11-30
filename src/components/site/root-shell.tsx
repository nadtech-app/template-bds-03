import "@/app/globals.css";

export function RootShell({ lang, children }: { lang: string; children: React.ReactNode }) {
  return <html lang={lang} suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600;700&family=Zalando+Sans+Expanded:wght@400;500;600;700&display=swap"/></head><body suppressHydrationWarning>{children}</body></html>;
}
