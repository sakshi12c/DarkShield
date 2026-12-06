import { Timer, AlertTriangle, Receipt, ThumbsDown, Lock, Percent } from "lucide-react";

export const PATTERN_META = {
  fake_urgency: { name: "Fake Urgency", icon: Timer, color: "#EF4444", examples: ["Only 1 item left", "Hurry up!", "Selling fast"], desc: "Countdown timers and 'hurry' banners that pressure you to buy before thinking." },
  scarcity: { name: "Scarcity", icon: AlertTriangle, color: "#F59E0B", examples: ["Few items remaining", "Last chance"], desc: "Bogus low-stock alerts that trigger fear of missing out." },
  hidden_costs: { name: "Hidden Costs", icon: Receipt, color: "#EF4444", examples: ["Convenience fee", "Extra charges"], desc: "Fees revealed only at checkout so the real price is higher than advertised." },
  confirm_shaming: { name: "Confirm Shaming", icon: ThumbsDown, color: "#8B5CF6", examples: ["No thanks, I don't want savings"], desc: "Guilt-tripping opt-out text that makes saying no feel foolish." },
  forced_action: { name: "Forced Actions", icon: Lock, color: "#06B6D4", examples: ["Login required", "Sign up to continue"], desc: "Mandatory sign-ups or app installs just to browse or buy." },
  misleading_discount: { name: "Misleading Discounts", icon: Percent, color: "#3B82F6", examples: ["Flash Sale", "Mega Sale", "90% OFF"], desc: "Inflated 'original' prices that make ordinary prices look like bargains." },
};

export const PRESETS = [
  { key: "amazon", name: "Amazon", url: "https://www.amazon.in/", color: "#F59E0B" },
  { key: "flipkart", name: "Flipkart", url: "https://www.flipkart.com/", color: "#3B82F6" },
  { key: "myntra", name: "Myntra", url: "https://www.myntra.com/", color: "#EC4899" },
  { key: "meesho", name: "Meesho", url: "https://www.meesho.com/", color: "#A855F7" },
];

export const levelColor = (level) => ({ Low: "#22C55E", Medium: "#F59E0B", High: "#EF4444" }[level] || "#3B82F6");

export const MODE_LABEL = {
  live: "Live page analysis",
  estimated: "Reference profile",
  limited: "Limited check",
};
