# Where the GPS Finally Gives Up

[![make.fun](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/vr23zone/gps-gives-up/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/vr23zone/gps-gives-up/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

Entry for the [make.fun bounty "Where the GPS Finally Gives Up"](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62).

`main.ts` writes a single line — what a GPS says out loud at the moment it finally gives up on you, 141 characters — to `/output/entry.txt`:

> Continue straight for — you know what, I followed you into a field, a river, and a wedding I wasn't invited to. I'm done. You're the map now.

The line opens in flat navigation voice, then breaks off: the device confesses everywhere it has loyally followed the driver — a field, a river, and a wedding it was not invited to — before quitting and handing the job back: you're the map now. No stock recalculating or signal-loss wording; the blame lands quietly on the person holding the device.

Run with Node 22: `node main.ts`. No arguments, no input, no network — fully deterministic.
