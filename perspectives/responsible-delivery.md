# Responsible Delivery: Who owns the outcome when no one wrote the code

More software engineering teams around the world are now using AI to ship code to production.

Delivery managers are less constrained by developer headcount when pushing features live, and small teams using AI-assisted workflows are now able to ship complex code to production within a sprint or two. Before the prevalent use of AI, when key stakeholders would try to add scope to the current sprint, Project Managers (PMs) pushed back, explaining the impact on delivery timelines and highlighting delivery capacity. Now, stakeholders say: “Just do it with AI, here, let me get you more tokens.”

The cost and time required to build software have fallen rapidly. In fact, instead of working for several days with a product designer or a frontend developer to produce prototypes for feedback, I increasingly find myself using AI to bridge the gap between intent and technical requirements.

And yet.

An [industry report](https://www.coderabbit.ai/blog/state-of-ai-vs-human-code-generation-report) observed 450+ open-source pull requests over a year and found that AI-generated code had 1.7 times more defects than human-written code. While technical constraints can help preserve software quality, process constraints do not disappear.

In my project meetings, engineers debate why someone did not add relevant edge cases to their test framework, or how QA found bugs that the developer claims should not have occurred. Now that the sheer volume of code being pushed to every new release is massive, some of the more recurring conversations in engineering calls have been about handling outages and bugs in production better.

An obvious path that teams with a strong engineering culture take is maintaining appropriate agent-instruction markdown files, so that new commits pushed by AI do not veer the codebase into becoming unmaintainable. Release managers advocate for more automated tests—sometimes rolling their own test suite with AI—and DevOps engineers build pipelines with enough checkpoints to restore safely. This builds guardrails around AI usage so one bad agent does not introduce vulnerabilities into production.

The more context about the repository an AI has, the better it is at doing what it is supposed to do. It *isn't*, however, better at synthesizing the lived experience of an engineer who was paged at 3 AM to fix a client site that was down. That's precisely why I cannot put an LLM on a performance improvement plan because it missed an obvious auto-scale parameter. Nor can I git blame a PR raised by a senior developer and assign them the task of restoring production, only to find commits pushed by Copilot AI while the developer was out to lunch.

When the success of a delivered feature is often measured by how stable it is post-production deployment, teams must align on who is responsible for the unintended consequences of an AI having access to production keys or increasingly reduced human-in-the-loop architectural decisions. It is therefore increasingly important for PMs to spearhead those conversations.

As the key translators between business intent and engineering capability, it is a logical evolution of the PM role to also own processes that make accountability explicit at each stage of the software development lifecycle.

Through lived experience, deciding what the definition of done looks like for a feature can immediately have huge gains for teams that move fast. For some tasks, this means having robust documentation of AI agent implementation changelogs, so the next AI agent that builds on top of the code has enough working context without a human rewriting system prompts that could be interpreted differently from the project's overall architecture. For others, this means building enough visibility into CI/CD workflows and stress tests so that breaking changes are caught early and provide enough information for a developer to address them before they are ever merged into main.

Apart from helping technical teams identify where they can use AI to augment workflows, delivery managers must also identify where human review of the output is non-negotiable. Feature validation must graduate from simply verifying that the desired behaviour works to understanding what else could break when the feature changes, and whether the team has enough visibility to catch those regressions before they reach production.

At the end of the day, responsible delivery consists of building systems that act as intentional guideposts to enforce accountability beyond simple code authorship.

Because when the question isn't about *who* wrote the code anymore, it needs to be about *whether* someone has exercised enough judgment to own what happens when that code meets production*.*

And if the PM has facilitated it.