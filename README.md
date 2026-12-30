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

## Why the cheapest point isn't always the right one

At the default settings, the cheapest handoff point is 82% sure. At that point, 9% of the answers the AI gives are still wrong. The simulator accepts them because it prices every mistake at ₹400, and at that price they cost less than sending more conversations to people.

That works when a mistake is cheap and easy to undo. It fails when one mistake can lock someone out of their account, move money or break a rule. An average hides that kind of harm, and it's hard to put an honest price on it. So decide how much risk is acceptable first, then look for the cheapest point within that limit.

Three example policies, using the default settings:

| Request type | Escalation policy | Handoff point | AI answers alone | Wrong AI answers | Cost each |
|---|---|---|---|---|---|
| **Routine information**, such as opening hours or how to find a setting | Cost-optimized threshold | 82% sure | 36% | 9% | ₹69 |
| **Sensitive account changes**, such as a new email address or user role | Stricter quality gate: at most 5% of AI answers wrong | 94% sure | 19% | 5% | ₹74 |
| **High-risk actions**, such as large refunds or deleting data | Mandatory human approval, however sure the AI is | Always hand over | 0% | None | ₹85 |

In this simulation, the stricter gate costs about ₹5 more per conversation than the cheapest point, and human approval about ₹16 more. Its ₹85 is ₹80 for the person plus ₹5 for the AI's preparation. That is the price of the lower risk, and it's a business decision, not something the simulator can settle.

Three rules make the policies work:

- **The action sets the policy, not the AI.** Decide the request type from what is about to happen, using fixed rules. An agent that rates its own risk can talk itself into the easier policy.
- **High confidence never skips a required approval.** The AI can prepare the action, but a person approves it before it happens.
- **When the type is unclear, use the stricter policy.**

The request types, the 5% limit and the costs are illustrative. All three rows use the same simulated conversations, so they compare policies, not real request types. The 94% also moves: across ten simulated samples, the 5% gate landed between 93% and 98%. A real team would set its limits with risk and compliance owners, and check them against its own conversations. The demo doesn't apply these policies for you, but you can see each row by moving the handoff point.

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

The conversations are simulated, so use the shape of the curve and not the exact figures. It uses one price for every mistake. Real mistakes range from harmless to very expensive, so risky requests need [their own policy](#why-the-cheapest-point-isnt-always-the-right-one). Those policies are written down here, not built into the demo.

## Run it

Open `index.html`. For the 10 tests, with Node 18 or later:

```bash
node --test
```

## What I'd add next

- Loading real conversations with confidence and outcome
- A separate handoff point for each type of request in the demo, using the three policies above
