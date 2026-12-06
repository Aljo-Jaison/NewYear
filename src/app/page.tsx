import { DEFAULT_HOME_RECIPIENT } from "@/data/recipients";
import { RecipientResolver } from "@/components/RecipientResolver";

export default function HomePage() {
  return <RecipientResolver isOg fallbackRecipient={DEFAULT_HOME_RECIPIENT} />;
}
