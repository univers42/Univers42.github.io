// The decision of hooks/scripts/risk.py (Univers42/harness42), rule for rule and in the same order.
// The rules themselves are in rules.json, read out of that file by a script.
export function decide(rules, command) {
  const flat = command.split(/\s+/).filter(Boolean).join(' ');
  for (const [pattern, why] of rules.deny) if (new RegExp(pattern, 'i').test(flat)) return { decision: 'deny', pattern, text: `Refused: ${why}. rules/risk.md treats this as a one-way door with no bounded blast radius. If it is genuinely intended, run it yourself — an agent should not be the one to do it.` };
  for (const [pattern, why] of rules.ask) if (new RegExp(pattern, 'i').test(flat)) return { decision: 'ask', pattern, text: `This ${why}. rules/risk.md: the irreversible needs an explicit human go-ahead. Confirm the target is what you think it is — state can change under a plan made several steps ago.` };
  return { decision: 'none', pattern: '', text: '' };
}
