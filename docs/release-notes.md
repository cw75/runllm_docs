---
sidebar_position: 13
---

# Release Notes

For release notes prior to Feb 10th, 2026, contact [vikram@runllm.com](mailto:vikram@runllm.com).

## Apr-02-2026

### New Features

- Datadog via MCP — External tools can use MCP-backed Datadog configuration.
- Pipeline-aware navigation — Pipeline selector and context across the app, refreshed sidebar, header, breadcrumbs, and command menu.

### Enhancements

- Buildkite external tools — Connectivity validation reduces misconfigured Buildkite setups.
- Pipeline deletion — Delete-pipeline APIs and cleanup cover related alerts, investigations, runbooks, chats, and linked data more thoroughly.
- Zendesk — Improved matching between Zendesk tickets and chat sessions in the embedded chat experience.

## Mar-30-2026
### New Features
- Focus area digests: Support for scheduled digest jobs tied to focus areas so teams can get summarized updates on what they care about.
- Agent scouting: Generic subagent “scout” communication improves how agents explore and share context during complex tasks.

### Enhancements
- Slack: Conversations can show when an investigation has started, so channels have clearer status at a glance.
- Datadog: The Datadog integration card now validates input more strictly, reducing misconfiguration and confusing errors.

### Bug Fixes
- Jira: Fixed an issue where JQL was not applied correctly when working across all projects (no project-specific JQL).

## Mar-24-2026

### Enhancements

- Streamlined UI with product clean-up improvements for a more organized workspace.

### Bug Fixes

- Resolved an issue with truncated URLs in Microsoft Teams — we now properly fetch the full, untruncated URL.

### Misc

- Bug fixes and performance improvements.

## Mar-19-2026

### New Features

- Buildkite integration — Connect your Buildkite pipelines for CI/CD visibility directly within RunLLM.
- Hypothesis-driven investigations in Slack — The triage agent now systematically generates and tests hypotheses to root-cause issues faster.
- QA mode for Slack triage agent — Test and validate triage agent behavior before deploying changes to production.
- External tool settings modal — Configure external tool integrations from a dedicated settings UI.

### Enhancements

- Customizable Slack deployment footer — Add custom hint text to the SRE footer in Slack and Teams for more actionable guidance.

### Misc

- Bug fixes and performance improvements.

## Mar-16-2026

### Enhancements

- Improved formatting and readability of Microsoft Teams messages.
- Improved layout and usability of the RCA Agent Investigation Table.
- Performance improvements for predictive alerting workflows.
- JIRA integration now fetches all available fields for issues.

### Misc

- Bug fixes and performance improvements.

## Mar-04-2026

### Enhancements

- Investigation Sidebar — The investigation sidebar now includes a "Tools Used" section, giving better visibility into what tools were invoked during an investigation.

### Bug Fixes

- Fixed a scroll bug in the LLM configuration form.
- Fixed a UI bug affecting alert rate display.

### Misc

- Bug fixes and performance improvements.

## Mar-03-2026

### New Features

- Focus Area Agent: Introduced the v2 focus area agent, enabling more targeted investigation workflows.
- Triage Investigation Names: V2 Triage investigations now display user-friendly names in the UI.
- Attachments in V2 Triage: Added support for attachments in V2 Triage agents on Slack and Teams.
- Attachments in Technical Q&A: Added support for attachments in Technical Q&A on Teams.

### Enhancements

- Gemini Model Upgrade: Upgraded Gemini from 3.0 to 3.1 for improved response quality.
- Security Dependency Updates: Updated dependencies to address known security vulnerabilities.

### Misc

- Bug fixes and performance improvements.

## Mar-02-2026

### New Features

- Added a footer to V2 Triage messages on Slack and Teams, and to Technical Q&A on Teams.

## Feb-26-2026

### Enhancements

- Improved GitHub tool to be able to checkout a specific commit or branch.

## Feb-19-2026

### New Features

- Added thread dump tool to alert triage agent.

### Bug Fixes

- Fixed runbook access control to properly enforce pipeline filters when listing by pipelines.
- Resolved security vulnerabilities.

### Misc

- Bug fixes and performance improvements.

## Feb-17-2026

### Enhancements

- Added support for Buildkite, Datadog, AppDynamics, Dynatrace, Honeycomb, Splunk

### Enhancements

- Enhanced follow-ups in the alert triage agents for Slack deployments.
- Enhanced functionality of the alert triage agent for Slack deployments.

### Misc

- Bug fixes and performance improvements.

## Feb-14-2026

### Bug Fixes

- Fixed an issue where agents may not be able to send messages in Microsoft Teams

## Feb-13-2026

### Enhancements

- Enhanced follow-ups in the alert triage agents (only available for Teams for now).
- Enhanced functionality of the alert triage agent (only available for Teams for now).

### Misc

- Bug fixes and performance improvements.

## Feb-10-2026

### New Features

- Self-hosted JIRA Support — The ability to ingest data from self-hosted JIRA instances is now enabled in RunLLM.

### Misc

- Bug fixes and performance improvements.
