# post-x-agent-builds-game-01


[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/xantuyz/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/xantuyz/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)


A short vertical video for make.fun's "The agent builds a game from one prompt" bounty ($100): my AI agent builds a playable Neon Breakout browser game from a single prompt — the video shows the prompt being typed, the agent's real terminal log, and 16 seconds of real gameplay in demo mode — and ends with make.fun's referral end card carrying my referral code. The post on X is the entry: this repository hands in its address in POST.json, and main.ts copies it to the grader's output. The game itself (game.html) is a single-file Neon Breakout with paddle, ball, colourful bricks, score and 3 lives, keyboard and mouse controls, plus a demo mode where the paddle plays itself.


## Run it


```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```


---


<sub>Entered on [make.fun](https://make.fun/?ref=b4rk0bn2&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
