---
sidebar_position: 3
slug: /guides/ways-to-use-ascii-diagram
title: Ways to Use ASCII Diagram
description: Practical patterns for using ASCII Diagram in technical writing, architecture work, and source-controlled docs.
---

# Ways To Use ASCII Diagram

This page is intentionally about workflows, not feature inventory.

ASCII Diagram is most useful when you treat it as a durable diagram workspace: a structured source file plus a renderer that makes text-friendly diagrams practical to maintain.

## Keep diagrams in the repo

One strong pattern is keeping diagrams beside the docs or code they explain.

Examples:

- architecture diagrams beside service code
- flow diagrams inside `docs/`
- API call diagrams near integration guides
- deployment sketches inside ADRs or runbooks

That keeps diagrams close to the thing they describe.

## Use it for reviewable technical communication

ASCII output is especially useful in places where screenshots are clumsy:

- pull requests
- issue comments
- commit messages
- Markdown documentation

The diagram becomes something people can quote, diff, and revise quickly.

## Plan structure before implementation

ASCII Diagram is lightweight enough for pre-code thinking:

- map a request path
- outline a data flow
- sketch a job pipeline
- compare current and proposed system shape

You can start rough and then tighten the diagram later without switching tools.

## Document systems without a design-suite dependency

Some teams do not want every diagram to depend on a heavyweight design or whiteboard tool.

ASCII Diagram is a good fit when you want:

- a small source-controlled artifact
- fast edits
- text-first sharing
- no requirement to open a proprietary canvas for every change

## Use it with Git

Because the source is just a file, Git becomes a normal part of the workflow:

- commit diagram changes with the code they explain
- review the source and the rendered output together
- keep branches for refactors of both code and docs
- preserve long-term diagram history

## Good fits for ASCII Diagram

ASCII Diagram is especially well suited if you want to:

- put technical diagrams in READMEs and docs
- keep source-controlled architecture sketches
- avoid screenshot-only review workflows
- generate copyable ASCII without hand-drawing every line
- preserve ownership of diagram source files

## Read this next

- [Organizing Diagram Files](/docs/guides/organizing-diagram-files)
- [Views and Panels](/docs/using-ascii-diagram/views-and-panels)
- [Working With Other Tools](/docs/guides/working-with-other-tools)
