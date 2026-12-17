# Anonymised sample data

Use `agent-monitor-sample-data.zip` to explore Agent Monitor offline. The sample illustrates the report layout and relationships. Its totals are not benchmarks for your deployment.

### Files

| File | What it holds | Read by |
|---|---|---|
| `arg_agent_config.csv` | Analytics Hub `arg_agent_config`: one row per Copilot Studio and Agent Builder agent (`CreatedIn` = `Copilot Studio Lite` is Agent Builder) | model |
| `arg_agent_detail.csv` | Agent-Monitor's own `arg_agent_detail`, keyed on `SnapshotDate` + `AgentResourceId`: last used, creator, component and knowledge-by-type counts | model |
| `arg_environments.csv` | Analytics Hub `arg_environments` | model |
| `arg_agent_flows.csv` | Analytics Hub `arg_agent_flows` (agent flows only) | model |
| `arg_foundry_resources.csv` | Analytics Hub `arg_foundry_resources`: Foundry accounts, projects and Machine Learning workspaces | model |
| `arg_status.csv` | Analytics Hub `arg_status`: one row per probe | contract only |
| `defender_ai_watchlist.csv` | Analytics Hub `defender_ai_watchlist`: the 22 tools hunted for | model |
| `defender_shadow_ai_daily.csv`, `defender_ai_installed.csv` | Analytics Hub's Shadow AI aggregates (headers only) | model |
| `defender_shadow_ai_device.csv` | Agent-Monitor's own per-device Shadow AI rows (headers only) | model |
| `DimUser.csv`, `FactAgentKnowledgeSource.csv`, `DimSharePointAgent.csv` | the Dataverse lanes, unchanged | model |
| `DimDate.csv` | date dimension | model |
| `DimAgent.csv`, `DimEnvironment.csv`, `DimAzureAIResource.csv`, `FactAgentConnector.csv`, `FactAgentFlow.csv`, `FactAgentKnowledge.csv`, `FactShadowAiSignal.csv`, `FactShadowAiDevice.csv` | the earlier flat layout, kept for the web app's sample generator (`app\scripts\prepare-sample.mjs`) | app only |

The risk rubric only evaluates “Shared tenant-wide and never used” for platforms with usage telemetry.

---

## Using it

Unzip `agent-monitor-sample-data.zip` anywhere, then open `pbip\Agent-Monitor.pbip` in Power BI Desktop.

In Power BI Desktop: **Home → Transform data → Manage parameters**, set

| Parameter | Value |
|---|---|
| `DataFolder` | the `data` folder inside the unzipped copy (no trailing slash) |
| `SourceMode` | `Csv` — leave as-is |

then **Close & Apply**. No credentials are requested: CSV mode reads nothing but the folder.

> The `pbip\` build is no longer a cut-down copy. It now carries the same 20 tables, 137
> measures and 11 report pages as `pbip-cloud\` — the two differ only in where each table gets
> its rows, which is what the `SourceMode` parameter selects. Named knowledge sources work here
> too, and the SharePoint inventory page reads `DimSharePointAgent.csv`.
>
> Per-conversation usage is not part of Agent-Monitor, so the sample carries no interaction data.
> Usage, value and cost are in [Analytics Hub](https://github.com/microsoft/AnalyticsHub-Dashboard).

### Shadow AI is empty on purpose

`defender_shadow_ai_daily.csv`, `defender_ai_installed.csv` and `defender_shadow_ai_device.csv`
(and the app's `FactShadowAiSignal.csv` and `FactShadowAiDevice.csv`) ship with their headers and no rows.

The sample contains no device detections. For live coverage, configure [Defender](../docs/deployment.md#lane-f--shadow-ai-on-endpoints) and check that the devices you expect are onboarded.
