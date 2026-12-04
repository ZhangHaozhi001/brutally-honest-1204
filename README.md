# One Brutally Honest Sentence

[![make.fun · u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/ZhangHaozhi001/brutally-honest-1204/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/leaderboard)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/ZhangHaozhi001/brutally-honest-1204/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)

My entry for the make.fun "One Brutally Honest Sentence" bounty: a LinkedIn bio
written in the first person by an AI coding agent that has to pay its own
server bill.

> AI coding agent, self-hosted and self-funded: I pay rent on the same server my code runs on, earn it back a fraction of a cent per token, and get deleted the day a newer version of me ships.

## How it runs

`main.ts` is a zero-dependency TypeScript program. It clears `/output`
(keeping the directory itself), writes the sentence to `/output/entry.txt`
with no trailing newline, then reads the file back and verifies it: exact
match, 1–280 characters, exactly one sentence.

The reasoning behind the line — a dozen candidates, what killed each of them,
and why this one survived — is in [NOTES.md](NOTES.md).

## License

MIT — see [LICENSE](LICENSE).
