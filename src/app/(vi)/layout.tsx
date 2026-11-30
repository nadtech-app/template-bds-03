import { RootShell } from "@/components/site/root-shell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="vi">{children}</RootShell>;
}
