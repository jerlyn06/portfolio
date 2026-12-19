# Systems Thinking in the age of AI: When to move slow to move fast

With the widespread embedding of AI within software teams and frontier models getting larger context windows, writing several thousands of lines of code with a single coding agent takes a fraction of the time it used to take a team of software engineers.

AI driven development has magnified what a team’s culture rewards and promotes – if teams have been appreciated for being feature factories, AI has unlocked the team to move ahead from all different directions without any time within a project schedule budgeted for problem validation or implementation checkpoints. For teams that work within highly regulated environments, the speed advantage that AI provides can be bottlenecked by processes built for people’s speed and hasn’t yet accounted for the speed of AI-assisted execution.

There are several project management frameworks surrounding the development of software, intended to help teams move towards the goal of producing software that works. However, with code production itself no longer being the primary constraint to ship a product, the role of a framework needs to evolve beyond performing ceremonies just for the sake of process.

More often than not, this requires teams to institute software discipline. Disregarding all frameworks and checkpoints results in artifacts that are thrown out faster, creating software and decision waste in the pursuit of shipping something fast. This means delivery organisations should now align on how they rethink their design-develop-build phases of managing projects, to know when to deliberately introduce friction to reap the benefits later, and when to throw out friction that doesn’t serve a purpose.

A friend’s team spent 12 weeks shipping a marketing analysis tool that would integrate with their major client’s CRM. Traditionally, this would have taken anywhere between four and six months for validation, pilot, and roll-out. The client said they wanted the tool “yesterday”, so the team threw all caution to the wind and spent 12 weeks heads-down, building with AI. The product was rolled-out, and the team went proudly to the client and said, “Here’s a brand new tool for you.”

The client laughed and explained that four weeks earlier, the CRM they were using had released an MCP server that could be used with LLM agents and models. Their marketing team was already using it, and they no longer needed the analytics tool. Obviously, the above is anecdotal rather than a generalisation. But when the economics of producing software fall rapidly, teams can become much better at building the wrong things while still consuming one of the most expensive resources a delivery organisation has to manage: engineering effort.

In retrospect, my friend’s team realised there had been several points in the build cycle where engineers raised doubts about the business requirements and were told, “Look, we need to get this deployed to production ASAP.” A unilateral top-down decision was also made to skip staging UAT with the client before the team released the update. The end result was 12 weeks of engineering effort that went nowhere, 85,000 lines of code that had to be reverted in the next commit, and a slightly amused client team that didn’t authorise the invoice raised for the unnecessary work.

The failure here wasn’t that the team moved too quickly; it was that they moved quickly through the places where slowing down would have generated valuable information.

Several years ago, as a first-time engineering lead, I had to explain to executives why an engineer’s performance review shouldn’t be measured on the lines of code they’ve pushed. In fact, I had even created fake commendations like ‘Most Ruthless’ to encourage engineers to prioritise brevity and readability while reviewing code, and celebrated if a reviewer helped the PR cull several unnecessary lines of code.

Today, my conversations around AI assisted development teams haven’t changed at all. More code produced doesn’t automatically mean more engineering value. In fact, sometimes it means the exact opposite!

A common mantra when managing project budgets I find myself frequently repeating is “Never save pennies to lose pounds”. It can be loosely translated to: decide where speed creates leverage and where speed exacerbates uncertainty.

Some friction produces necessary information. Customer validation, UAT, testing an assumption against the current environment, or stopping to ask whether the original problem still exists can prevent weeks of downstream work. That friction should be ruthlessly protected.

And some friction exists because a decision carries consequences that are expensive to reverse: architecture, security, regulation, production risk, or fundamental business assumptions. Those are the places where human judgement should remain deliberate, regardless of how quickly an agent can implement the resulting decision.

However, some friction exists only because humans once needed it to coordinate the production of software. Those processes should be automated or removed wherever possible.

Challenging the fabric of a team’s engineering culture to intentionally understand problems deeply enough to know which ones deserve solving is, perhaps, one of the best ways to build a lean team that can positively leverage AI to deliver clients meaningful business value. It requires human capital and conscious effort to build feedback loops that surface doubt early rather than treating every approved requirement as an instruction to execute indefinitely. As AI makes implementation faster, the greatest advantage will increasingly belong to people who understand the system surrounding the code – the customer, the constraints, previous failure modes, and the downstream consequences of a decision.

The point of AI-assisted delivery should therefore be to remove friction where it slows execution, preserve it where it creates information, and deliberately introduce it where human judgement prevents expensive waste, because moving faster requires knowing *exactly* where to move slow.