import { HomeGold } from "@/components/home/home-gold";
import { HomeInk } from "@/components/home/home-ink";
import type { Locale } from "@/content/types";
import { auth } from "@/auth";
import { getTheme } from "@/lib/theme";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const [theme, session] = await Promise.all([getTheme(), auth()]);
  const props = { locale: locale as Locale, signedIn: Boolean(session?.user) };
  return theme === "ink" ? <HomeInk {...props} /> : <HomeGold {...props} />;
}
