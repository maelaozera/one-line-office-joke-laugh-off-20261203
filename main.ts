import { mkdirSync, writeFileSync } from "node:fs";

// One-line office joke for the One-Line Office Joke Laugh-Off.
// The entry is a single line about open-plan office life: the old
// water-cooler gossip now lives in a searchable channel, so the
// punchline turns on what a search box does to office gossip.
const JOKE =
  "Our open-plan office replaced the water cooler with a Slack channel, so now the gossip has a search function.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
