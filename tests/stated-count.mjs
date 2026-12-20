/** Read a server's published count from llms.txt, independent of facts.json. */
export function statedCount(text, noun) {
  const pattern = noun === "tools"
    ? /\b(\d+)\s+(?:hosted\s+)?(?:MCP\s+)?tools\b/i
    : /\b(\d+)\s+(?:MCP\s+)?personas\b/i;
  const match = text.match(pattern);
  return match ? Number(match[1]) : null;
}
