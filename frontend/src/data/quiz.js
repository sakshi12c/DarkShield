export const QUIZ = [
  { q: "A product page shows 'Only 1 left in stock — 27 people are viewing this!'. What is this most likely?", options: ["Helpful stock info", "Fake urgency / scarcity", "A shipping update", "A customer review"], answer: 1, explain: "Combining low stock with live viewer counts is a classic pressure tactic. These numbers are often fabricated or exaggerated to rush you." },
  { q: "At checkout a ₹49 'convenience fee' appears that was never shown on the product page. This is called…", options: ["Hidden costs", "Loyalty reward", "Price matching", "Forced action"], answer: 0, explain: "Hidden costs (drip pricing) reveal fees late, when you're already committed. Always compare the final total, not the headline price." },
  { q: "A pop-up's decline button says 'No thanks, I prefer paying full price'. Which dark pattern is this?", options: ["Misleading discount", "Scarcity", "Confirm shaming", "Bait and switch"], answer: 2, explain: "Confirm shaming uses guilt-laden wording so declining feels foolish. You can safely decline offers you don't want." },
  { q: "A site asks you to 'Sign up to see the price'. What's the best response?", options: ["Sign up immediately", "Look for guest browsing or check other stores", "Share your phone number", "Download their app"], answer: 1, explain: "Forced actions collect your data before you can make a decision. Seek guest options or compare elsewhere first." },
  { q: "A timer says 'Deal ends in 04:59'. You refresh and it resets to 05:00. This means…", options: ["The deal was extended for you", "The timer is fake urgency", "Your internet is slow", "It's a bug that helps you"], answer: 1, explain: "Resetting countdowns are fabricated urgency. A genuine deadline doesn't restart on refresh." },
  { q: "An item shows 'MRP ₹9,999 — now ₹999 (90% OFF)'. What should you do first?", options: ["Buy before it ends", "Check price history and other stores", "Share it with friends", "Add 3 to cart"], answer: 1, explain: "Inflated reference prices make discounts look huge. Price trackers often reveal the item usually sells near the 'sale' price." },
  { q: "Which of these is NOT a dark pattern?", options: ["Pre-ticked paid insurance checkbox", "Clear total price shown upfront", "'Last chance!' on an always-available item", "Hard-to-find unsubscribe link"], answer: 1, explain: "Transparent, upfront pricing is ethical design. The others are sneaking, false scarcity and obstruction." },
  { q: "'Flash Sale — Mega Savings!' banners appear every single day on a site. This is an example of…", options: ["Seasonal pricing", "Misleading discounts / false urgency", "Customer loyalty", "Fair competition"], answer: 1, explain: "Permanent 'flash' sales create a false sense of rarity. If a sale never ends, it isn't really a sale." },
];

export const awarenessLevel = (score, total) => {
  const pct = (score / total) * 100;
  if (pct >= 85) return { label: "Dark Pattern Master", color: "#22C55E", note: "You spot manipulation instantly. Share your knowledge!" };
  if (pct >= 60) return { label: "Vigilant Shopper", color: "#06B6D4", note: "Great instincts. A few tricks still slip through — stay sharp." };
  if (pct >= 35) return { label: "Aware Beginner", color: "#F59E0B", note: "You know the basics. Review the explanations to level up." };
  return { label: "Easy Target", color: "#EF4444", note: "Dark patterns may be influencing you. Run scans before you shop." };
};
