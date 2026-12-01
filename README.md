# Pitch the 1 kg High-Protein Pizza

[![make.fun · u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/lironghua072-sys/one-kg-protein-pizza-pitch/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/lironghua072-sys/one-kg-protein-pizza-pitch/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

One short pitch for a 1 kg high-protein pizza — a real pizza, built like an
athlete. The program writes the pitch to `/output/entry.txt`.

Bounty: https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0

## The pitch

> One kilo of pizza, about 130g of protein — and not a scoop of powder in sight.
>
> The crust is just two things: 280g fat-free Greek yogurt kneaded with 240g self-raising flour. It rolls out soft, bakes crisp at the edges, and already carries 50g of protein. Then 100g tomato passata, 140g mozzarella that melts and pulls, 30g Parmesan, 110g sliced chicken breast and 50g turkey pepperoni, spinach scattered on top.
>
> 220°C, 12 minutes, one tray, everything shop-bought. Cut it in four and every quarter is a proper meal — cheesy, salty, filling. Bake it Friday night, feel good Saturday morning.

## How it runs

`main.ts` (Node 22, standard library only) writes the pitch to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), after checking it
against the competition gate: UTF-8 text of 1 to 600 characters.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
