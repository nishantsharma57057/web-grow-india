import { redirect } from "next/navigation";

export default async function IndustryDemoIndex({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry } = await params;
  redirect(`/demos/${industry}/basic`);
}
