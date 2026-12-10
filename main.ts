// Entry for make.fun "One Sentence to Grow AgentQuest" bounty.
// The entry itself is the one sentence printed below (146 characters).
// The idea ties the two metrics into one loop instead of asking for
// either one on its own, which is what pairwise judging rewards: a
// concrete mechanism beats a generic call to market harder.
//   - every daily check-in mints a dated badge on the spot, so each
//     check-in IS a badge mint (both numbers move together);
//   - a complete seven-day set of dated badges earns a rare badge,
//     so the reason to come back tomorrow is a collection to finish,
//     not a reminder to check in.
const LINE =
  "Mint each daily check-in as a dated badge on the spot, and award a rare badge for every complete seven-day set, so checking in becomes collecting.";

// Guard: the entry must stay exactly one sentence of 146 characters.
// If the sentence ever changes length, fail loudly instead of printing
// a different entry.
if (LINE.length !== 146) {
  console.error(`entry sentence must be 146 characters, got ${LINE.length}`);
  process.exit(1);
}

console.log(LINE);
