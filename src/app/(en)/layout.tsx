import { RootShell } from "@/components/site/root-shell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en-US">{children}</RootShell>;
}
