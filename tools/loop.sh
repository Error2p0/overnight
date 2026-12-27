#!/bin/bash
# Replays the recorded balance path, 10,000 games per step. Output: log/steps/*.txt
cd "$(dirname "$0")/.." && mkdir -p log/steps
G=${GAMES:-2000}; r(){ n=$1; shift; build/balance $G 12 base "$@" > log/steps/$n.txt; echo "$n: $(tail -1 log/steps/$n.txt)"; }
V=vals=1,1,1,2,2,2,3,3,3
r 00-base
r 01-no-fours $V
r 02b-twos-draw-only $V abv=0,1,0,0,0
r 02-ones-draw $V abv=1,0,0,0,0
r 03-ones-play-on $V abv=4,0,0,0,0
r 04-twos-draw $V abv=4,1,0,0,0
r 05-vip-after-midnight $V abv=4,1,0,0,0 halves=1
r 06-losers-take-back-best $V abv=4,1,0,0,0 halves=1 consol=1
r 07-extra-start-card $V abv=4,1,0,0,0 halves=1 consol=1 seat2=1,0 seat3=1,1,0 seat4=1,1,1,0
r 08-finisher-loses-ties $V abv=4,1,0,0,0 halves=1 consol=1 tie=0
r 09-three-guests-in-row $V abv=4,1,0,0,0 halves=1 consol=1 rows=3,3,4
r 10-everyone-one-more-turn $V abv=4,1,0,0,0 halves=1 consol=1 rows=3,3,4 equal=2
r 11-two-player-starter $V abv=4,1,0,0,0 halves=1 consol=1 rows=3,3,4 seat2=1,0
