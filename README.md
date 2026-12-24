# Handoff Point

How sure should an AI agent be before it answers on its own? Set the bar low and wrong answers get out. Set it high and people do all the work. This finds the cheapest place to put it.

[Try it](https://lakshmiprasanna93.github.io/handoff-point/)

## What you set

- What a wrong answer costs
- What a person's reply costs
- What an AI answer costs
- How honest the agent's confidence is

Then move the handoff point and watch the split between AI and people, the share of wrong answers, and the cost of each conversation.

## What it shows

**When confidence is honest, there's a simple rule.** Answer when you're surer than 1 − (person ÷ wrong answer). If a person costs ₹80 and a mistake costs ₹400, that's 80%.

**When confidence isn't honest, no bar works well.** Turn honesty down and the curve flattens: the agent is as likely to be wrong at "95% sure" as at "60% sure". Fixing that comes before choosing a number.

**Sometimes the agent doesn't pay.** You pay for the AI on every conversation, including the ones it hands over. If people alone are cheaper, the page says so.

## How it works

It simulates 4,000 conversations, each with a confidence and a right or wrong answer. Then it works out the cost at every possible handoff point from 0% to 100%, plus never letting the AI answer.

## Choices I made

- **Cost, not accuracy, is the target.** "90% accurate" doesn't tell you where to set the bar. The price of being wrong does.
- **Handed-over conversations pay twice**, for the AI's attempt and for the person. Leaving that out makes every agent look better than it is.

## How it was made

| | |
|---|---|
| **My contribution** | I chose the problem and the product direction, and decided what shipped. |
| **Development** | AI-assisted, under my direction. |
| **AI in the product** | **None.** It simulates an AI agent's confidence with a formula, and never calls a model. |
| **Evidence and docs** | 10 tests, on simulated conversations. No PRD, and no real agent data yet. |

## What it can't do

The conversations are simulated, so use the shape of the curve and not the exact figures. It uses one price for every mistake. Real mistakes range from harmless to very expensive, so risky topics need their own bar, or no AI at all.

## Run it

Open `index.html`. For the 10 tests, with Node 18 or later:

```bash
node --test
```

## What I'd add next

- Loading real conversations with confidence and outcome
- A separate handoff point for each type of question
