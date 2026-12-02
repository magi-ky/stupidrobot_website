import { FaDiscord } from "react-icons/fa";
import { discordInvite } from "../data/site";

function DiscordButton({ className = "btn btn--primary", children = "Join the Discord" }) {
  if (!discordInvite) {
    return (
      <span className={`${className} btn--disabled`} aria-disabled="true">
        <FaDiscord aria-hidden="true" /> Discord invite coming soon
      </span>
    );
  }
  return (
    <a href={discordInvite} target="_blank" rel="noreferrer" className={className}>
      <FaDiscord aria-hidden="true" /> {children}
    </a>
  );
}

export default DiscordButton;
