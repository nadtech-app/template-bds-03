import { notFound } from "next/navigation";
import type { Metadata } from "next";
import posts from "@/data/posts.json";
import { ArticlePage } from "@/components/site/home-page";

export const dynamicParams = false;
export function generateStaticParams() { return posts.filter((post) => post.locale === "en").map(({ slug }) => ({ slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const post = posts.find((item) => item.locale === "en" && item.slug === slug); return { title: post?.title }; }
export default async function Page({ params }: Props) { const { slug } = await params; if (!posts.some((post) => post.locale === "en" && post.slug === slug)) notFound(); return <ArticlePage slug={slug} locale="en"/>; }
