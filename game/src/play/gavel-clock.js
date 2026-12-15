// The gavel clock: each room is an auction, and the forgery sells when time runs out.
// The call rises as the clock falls: bidding open, going once, going twice, last call.

export function timeLeft(hunt) {
  return Math.max(0, hunt.seconds - hunt.elapsed - hunt.clockSpent);
}

export function auctionCall(hunt) {
  const share = timeLeft(hunt) / hunt.seconds;
  if (share <= 0) return { call: 'SOLD', level: 4 };
  if (share <= 0.12) return { call: 'LAST CALL', level: 3 };
  if (share <= 0.3) return { call: 'GOING TWICE', level: 2 };
  if (share <= 0.55) return { call: 'GOING ONCE', level: 1 };
  return { call: 'BIDDING OPEN', level: 0 };
}

export function formatClock(seconds) {
  const s = Math.ceil(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
