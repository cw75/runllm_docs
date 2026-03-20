# CLAUDE.md

This file provides guidance to Claude Code when working in the RunLLM docs repository.

## Purpose

This repo contains the RunLLM public documentation site. The primary task Claude Code performs here is writing and improving integration documentation pages, sourced from the RunLLM application code at `~/Documents/RunLLM/`.

---

## Writing Integration Documentation

### Two types of integrations

RunLLM has two integration categories. Identify which type you're documenting:

| Type | What it does | UI form configs | Backend implementation |
|------|-------------|-----------------|----------------------|
| **Data source** | Ingests data into the knowledge base | `~/Documents/RunLLM/src/ui-v2/src/forms/configs/datasources/<name>.ts` | `~/Documents/RunLLM/src/shared/shared/data_loaders/<name>.py` + `config.py` |
| **SRE tool** | Agent uses it during investigations | `~/Documents/RunLLM/src/ui-v2/src/forms/configs/tools/<name>.ts` | `~/Documents/RunLLM/src/shared/shared/tools/core/<name>_tool.py` |

---

### Step 1: Read the source of truth

Before writing any doc, read these files from `~/Documents/RunLLM/`:

1. **UI form config** — primary source. Contains every field the user sees: name, label, type, required/optional, placeholder, description, and validation (zod schema). Use this to build the parameter list.
2. **Backend implementation** — skim the loader or tool class for capabilities, auth flow, and nuances worth documenting (pagination, recursive traversal, rate limits, etc.).
3. **Config class** in `src/shared/shared/data_loaders/config.py` — for data sources, check the Pydantic model fields and validators for additional constraints.

---

### Step 2: Write the documentation

#### Heading

Use an `###` heading matching the integration's display name (e.g., `### Datadog`, `### AWS CloudWatch`). This goes inside `docs/data-sources/index.md` under the appropriate section.

**Logo in heading**: If a logo image exists in `static/img/` for the integration, embed it inline using:
```markdown
### <img src="/img/<name>-logo.png" width="22" style={{verticalAlign: 'middle', marginRight: '8px', marginBottom: '3px'}} /> Integration Name
```

#### Template

```markdown
### <Integration Name>

<1-2 sentence overview of what this integration does and why it's useful.>

**Required parameters**
* *<Parameter label>*: <Description. Pull from the form config's `description` or `placeholder` fields. Include format hints and examples.>

**Optional parameters**
* *<Parameter label>*: <Description. Note defaults when available.>
```

#### Parameter format: bullets vs. table

- **Use bullet lists** (the default) for simple parameters where the label alone is mostly self-explanatory.
- **Use a table** when parameters are dense, interdependent, or each need a full sentence of explanation — especially for API key + application key pairs or region-sensitive URLs. Format:

```markdown
| Parameter | Description |
|-----------|-------------|
| **Label** | Description |
```

#### Additional sections (include when applicable)

- **OAuth flow**: If the integration uses OAuth (look for `auth_resp_url`, `oAuth` in the form config, or an entry in `src/ui-v2/src/oauth_apps/`), use the pattern: "Once you hit `Save`, you will be redirected to the [X] app installation page. Select the right workspace and install the RunLLM app; this requires admin permissions."
- **API key setup**: If the integration uses API keys (`SECRETFIELD` type in form config), explain where to create the key and what permissions it needs.
- **Tips / admonitions**: Use Docusaurus `:::tip` or `:::info` blocks for important setup notes. Multiple admonition blocks are fine — split them by topic rather than combining unrelated notes into one block.

#### Style rules

- Use `**` for parameter group headings (Required parameters, Optional parameters).
- Use `*` (italic) for individual parameter names within bullet lists.
- Keep descriptions concise and user-facing — no implementation details.
- Focus on what the user needs to *do*, not how the code works.
- Match the voice of existing well-documented integrations (Slack, GitHub Issues, Zendesk, Datadog) in `docs/data-sources/index.md`.
- Always include concrete examples for fields that take structured input (URLs, IDs, domain names).

#### SRE tool integrations

For SRE tools, include a `**The agent can:**` section after the overview and before the parameter section. Derive the capability list from the tool implementation's methods:

```markdown
### <Integration Name>

<1-2 sentence overview.>

**The agent can:**
- <Capability derived from tool methods, e.g., "Search and filter logs using X query syntax">
- <Capability>

| Parameter | Description |
|-----------|-------------|
| **Label** | Description |

**Optional parameters**
* *Rules / Instructions*: Free-form instructions that guide the agent on how to use this integration (e.g., `"Only query the production index"`).
```

Always include *Rules / Instructions* as an optional parameter for SRE tools.

---

### Step 3: Placement

- Data sources go in `docs/data-sources/index.md`, in the existing list order. Also add the integration name to the bulleted list at the top of the file.
- If creating a standalone page, place it at `docs/data-sources/<name>.md` and add it to the sidebar.

---

### Reference: well-documented integrations

**Data source reference** (Zendesk — OAuth, bullet list params):

```markdown
### Zendesk tickets

To ingest Zendesk tickets as a data source, you will need to set:

* *Zendesk subdomain name*: The name of your Zendesk organization. This will typically be the URL prefix that you see in Zendesk links (e.g., runllm.zendesk.com).
* *Ticket history*: The length (in days) of the ticket history that should be ingested.

Once you hit `Save`, you will be redirected to the Zendesk app installation page. Select the right workspace and install the RunLLM app; this requires admin permissions.
```

**SRE tool reference** (Datadog — logo heading, "agent can" section, table params, multiple admonitions):

```markdown
### <img src="/img/datadog-logo.png" width="22" style={{verticalAlign: 'middle', marginRight: '8px', marginBottom: '3px'}} /> Datadog

Connect your Datadog account to give RunLLM's SRE agent real-time access to your observability data. During incident investigations, the agent can search logs, query timeseries metrics, and explore metric metadata — all directly from your Datadog environment.

**The agent can:**
- Search and filter logs using Datadog query syntax
- Estimate log volumes before fetching full results
- Aggregate logs by facets (service, host, status, etc.)
- Query timeseries metrics and explore metric tags
- Inspect log indexes and processing pipelines to scope queries accurately

| Parameter | Description |
|-----------|-------------|
| **Base URL** | Your Datadog API base URL. Must match your site region — using the wrong region will result in authentication errors. |
| **API Key** | A Datadog API key with read access. Create one under **Organization Settings > API Keys**. |
| **Application Key** | A Datadog application key with read access. Create one under **Organization Settings > Application Keys**. |

**Optional parameters**
* *Rules / Instructions*: Free-form instructions that guide the agent on how to use this integration.

:::tip[Find your Base URL]
...
:::

:::info[Use a read-only service account]
...
:::
```

---

## Repo structure

```
docs/
├── data-sources/
│   └── index.md        # Main data sources page (all integrations listed here)
├── deployments/
│   └── index.md        # Deployment/channel integration docs
├── index.md            # Homepage
├── instant-learning.md
└── release-notes.md
```
