// Static reference tables, adapted from the semantic model (tables/*.tmdl and expressions.tmdl) for the inventory-only app.
// Agent 365 is an optional comparison: nothing here is needed to run Agent-Monitor.

export interface AgentGap { sortOrder: number; status: 'Open' | 'Closed'; capability: string; whyMissing: string; howToClose: string }
export interface ApiCoverageRow { sortOrder: number; source: string; endpoint: string; result: string; verdict: string; whatItGives: string }
export interface TelemetryCoverageRow { sortOrder: number; platform: string; inventory: string; configuration: string; sharing: string; usageSignal: string; whyNot: string }
export interface RiskFactorRow { sortOrder: number; factor: string; score: number; rationale: string }
export interface WatchItem { category: string; vendor: string; appName: string; posture: string; softwareMatch: string; vendorMatch: string; processName: string; domain: string }

export const AGENT_GAPS: AgentGap[] = [
  {
    "sortOrder": 1,
    "status": "Open",
    "capability": "Agent identity / Entra Agent ID",
    "whyMissing": "Agent 365 surfaces agent identities as first-class directory objects.",
    "howToClose": "Partly covered: entraAppId is captured per agent, and creator/owner GUIDs are already resolved to real names via Graph directoryObjects/getByIds. Join to Entra service principals for sign-in logs."
  },
  {
    "sortOrder": 2,
    "status": "Open",
    "capability": "DLP policy violations",
    "whyMissing": "Agent 365 flags policy breaches.",
    "howToClose": "Power Platform DLP policies via the BAP API, joined to the connector fact table already in this model."
  },
  {
    "sortOrder": 3,
    "status": "Open",
    "capability": "Foundry agent-level inventory",
    "whyMissing": "Individual agents inside a Foundry project.",
    "howToClose": "Foundry data-plane /assistants API per project endpoint; needs per-project RBAC and the real project endpoint."
  },
  {
    "sortOrder": 4,
    "status": "Open",
    "capability": "Teams / M365 publication state",
    "whyMissing": "Whether an agent is published to the Teams app catalog.",
    "howToClose": "Graph /appCatalogs/teamsApps with AppCatalog.Read.All via an app registration."
  },
  {
    "sortOrder": 5,
    "status": "Open",
    "capability": "Lifecycle enforcement",
    "whyMissing": "Agent 365 can block, quarantine and retire agents.",
    "howToClose": "Not closable read-only. Power Platform admin PowerShell can disable agents, but there is no equivalent governance surface."
  },
  {
    "sortOrder": 6,
    "status": "Closed",
    "capability": "SharePoint agent inventory",
    "whyMissing": "SharePoint agents are .agent files in document libraries, not Power Platform resources, so Azure Resource Graph cannot enumerate them.",
    "howToClose": "Closed by SharePointAgentLogging. A daily Purview sharePointFileOperation query for .agent reconstructs the latest observed state per ListItemUniqueId and lands it in Dataverse. This is an observed-retention inventory: a file with no operation inside the configured audit window remains invisible."
  },
  {
    "sortOrder": 7,
    "status": "Closed",
    "capability": "Named knowledge sources",
    "whyMissing": "Resource Graph carries knowledge counts by type only - no URL appears anywhere in an agent properties.",
    "howToClose": "Closed for Copilot Studio by the knowledge sweep: botcomponents (componenttype 16) read from every environment Dataverse and republished into the one environment the model reads. Agent Builder stays uncovered because those agents are never stored in Dataverse. The page carries the sweep date and flags it STALE past a week - a dataset refresh proves the table was read, not that the names are current."
  }
]

export const API_COVERAGE: ApiCoverageRow[] = [
  {
    "sortOrder": 1,
    "source": "Azure Resource Graph",
    "endpoint": "PowerPlatformResources / microsoft.copilotstudio/agents",
    "result": "Supported",
    "verdict": "Working",
    "whatItGives": "Full agent inventory for Copilot Studio and Agent Builder, including topics, tools, knowledge, connectors, sharing, model and orchestration."
  },
  {
    "sortOrder": 2,
    "source": "Azure Resource Graph",
    "endpoint": "PowerPlatformResources / microsoft.powerplatformusage/usagerecords",
    "result": "Supported",
    "verdict": "Working",
    "whatItGives": "Per-resource lastUsed signal. It drives last-used dates and idle and dormant status."
  },
  {
    "sortOrder": 3,
    "source": "Azure Resource Graph",
    "endpoint": "PowerPlatformResources / microsoft.powerplatform/environments",
    "result": "Supported",
    "verdict": "Working",
    "whatItGives": "Environment names, types, regions and managed status."
  },
  {
    "sortOrder": 4,
    "source": "Azure Resource Graph",
    "endpoint": "PowerPlatformResources / agentflows + m365agentflows",
    "result": "Supported",
    "verdict": "Working",
    "whatItGives": "Autonomous agent flows and Microsoft 365 agent flows."
  },
  {
    "sortOrder": 5,
    "source": "Azure Resource Graph",
    "endpoint": "resources / cognitiveservices + machinelearningservices",
    "result": "Supported",
    "verdict": "Working",
    "whatItGives": "Azure AI Foundry accounts, hubs and projects."
  },
  {
    "sortOrder": 6,
    "source": "Microsoft Graph",
    "endpoint": "/copilot/admin/catalog/packages",
    "result": "Optional",
    "verdict": "Agent 365 only (optional)",
    "whatItGives": "The Copilot package registry requires an Agent 365 licence. Agent Monitor uses Resource Graph instead."
  },
  {
    "sortOrder": 7,
    "source": "Microsoft Graph",
    "endpoint": "/beta/copilot/agents",
    "result": "Not used",
    "verdict": "Agent 365 only (optional)",
    "whatItGives": "The template does not depend on this beta endpoint."
  },
  {
    "sortOrder": 8,
    "source": "Microsoft Graph",
    "endpoint": "/appCatalogs/teamsApps",
    "result": "Optional",
    "verdict": "Needs consent",
    "whatItGives": "Reading the Teams app catalogue requires AppCatalog.Read.All consent."
  },
  {
    "sortOrder": 10,
    "source": "Microsoft Graph",
    "endpoint": "/v1.0/directoryObjects/getByIds",
    "result": "Supported",
    "verdict": "Working",
    "whatItGives": "Resolves agent creator and owner GUIDs to real display names and UPNs. Works with the plain Azure CLI token - no app registration needed."
  },
  {
    "sortOrder": 11,
    "source": "Dataverse Web API",
    "endpoint": "botcomponents (componenttype 16)",
    "result": "Scheduled sweep",
    "verdict": "Working",
    "whatItGives": "The sweep reads named knowledge sources from Dataverse in each selected environment. Provision an application user in each and check the sweep log for access errors."
  },
  {
    "sortOrder": 12,
    "source": "Power Platform BAP / PPAPI",
    "endpoint": "environments",
    "result": "Alternative",
    "verdict": "Working",
    "whatItGives": "Resource Graph supplies the environment list for inventory."
  },
  {
    "sortOrder": 13,
    "source": "api.powerplatform.com",
    "endpoint": "resourcequery (inventory API)",
    "result": "Not used",
    "verdict": "Not used",
    "whatItGives": "The template uses Resource Graph for Power Platform inventory."
  },
  {
    "sortOrder": 17,
    "source": "Dataverse Web API",
    "endpoint": "bots (Agent Builder coverage)",
    "result": "Not available",
    "verdict": "Structural gap",
    "whatItGives": "Resource Graph provides knowledge types for Agent Builder. The Dataverse sweep cannot supply named sources for these agents."
  },
  {
    "sortOrder": 18,
    "source": "Microsoft Defender",
    "endpoint": "api.security.microsoft.com/api/advancedqueries",
    "result": "Power BI",
    "verdict": "Working",
    "whatItGives": "Advanced hunting reads software, process and network events on onboarded devices. Use an account with hunting access. In the service, select Skip test connection because the host root can return 404. Check access before interpreting empty results."
  },
  {
    "sortOrder": 19,
    "source": "Microsoft Defender",
    "endpoint": "DeviceTvmSoftwareInventory (licensing)",
    "result": "Licence required",
    "verdict": "Working",
    "whatItGives": "Software inventory requires Defender for Endpoint P2 or the standalone Defender Vulnerability Management add-on. Coverage depends on device onboarding and permissions."
  },
  {
    "sortOrder": 20,
    "source": "Microsoft Defender",
    "endpoint": "DeviceTvmSoftwareInventory (matching)",
    "result": "Prefix match",
    "verdict": "Working",
    "whatItGives": "The installed layer matches software by name prefix or vendor to avoid mistaking package names for applications. The executed layer matches exact file names."
  },
  {
    "sortOrder": 21,
    "source": "Azure Resource Graph",
    "endpoint": "PowerPlatformResources / createdIn (inventory completeness)",
    "result": "Inventory check",
    "verdict": "Working",
    "whatItGives": "Compare totals by createdIn with the paged inventory. Order by id, not titleId, because drafts can lack a titleId. Copilot Studio Lite identifies Agent Builder."
  },
  {
    "sortOrder": 22,
    "source": "Azure AI Foundry data plane",
    "endpoint": "<project>.services.ai.azure.com/api/projects/*/assistants",
    "result": "Role required",
    "verdict": "Needs data-plane role",
    "whatItGives": "Resource Graph counts projects in readable subscriptions, not individual agents. To enumerate agents, grant the appropriate data-plane role on each project."
  },
  {
    "sortOrder": 24,
    "source": "Microsoft Graph Purview audit query",
    "endpoint": "/v1.0/security/auditLog/queries (sharePointFileOperation, keyword .agent)",
    "result": "Scheduled collection",
    "verdict": "Working",
    "whatItGives": "SharePointAgentLogging uses AuditLogsQuery.Read.All to group .agent file operations by ListItemUniqueId. The latest operation determines the item state. Files without events in the lookback window are not visible."
  }
]

export const TELEMETRY_COVERAGE: TelemetryCoverageRow[] = [
  {
    "sortOrder": 1,
    "platform": "Copilot Studio",
    "inventory": "Full",
    "configuration": "Full",
    "sharing": "Full",
    "usageSignal": "Yes - lastUsed timestamp",
    "whyNot": "Copilot Studio agents are Dataverse-backed Power Platform resources, so they emit microsoft.powerplatformusage/usagerecords. Message and user counts are out of scope here: see Analytics Hub."
  },
  {
    "sortOrder": 2,
    "platform": "M365 Copilot Agent Builder",
    "inventory": "Full",
    "configuration": "Full",
    "sharing": "Full",
    "usageSignal": "None (see Analytics Hub)",
    "whyNot": "Declarative agents run inside the Microsoft 365 Copilot host, not the Power Platform runtime, so they emit no Power Platform usage records at all. Agent-Monitor therefore shows them with no usage signal, so idle and dormant status does not apply to them. Their usage comes from the audit log, which Analytics Hub reads."
  },
  {
    "sortOrder": 3,
    "platform": "Azure AI Foundry",
    "inventory": "Projects only",
    "configuration": "Partial",
    "sharing": "N/A",
    "usageSignal": "None",
    "whyNot": "Resource Graph sees Foundry projects but not the agents inside them, and exposes no usage or activity timestamp for them at all - the Power Platform usage-record table only covers Power Platform resources. Per-agent inventory needs the Foundry data-plane /assistants API on each project's own endpoint."
  },
  {
    "sortOrder": 4,
    "platform": "Agent flows",
    "inventory": "Full",
    "configuration": "Full",
    "sharing": "N/A",
    "usageSignal": "Yes - lastUsed timestamp",
    "whyNot": "Agent flows are Power Automate resources and can emit usage records."
  }
]

export const RISK_FACTORS: RiskFactorRow[] = [
  {
    "sortOrder": 1,
    "factor": "No authentication configured",
    "score": 3,
    "rationale": "The agent can be reached anonymously."
  },
  {
    "sortOrder": 2,
    "factor": "Agent is quarantined",
    "score": 3,
    "rationale": "Already flagged by the platform as unsafe."
  },
  {
    "sortOrder": 3,
    "factor": "Shared with the entire tenant",
    "score": 2,
    "rationale": "Every user in the tenant can see and run it."
  },
  {
    "sortOrder": 4,
    "factor": "Shared tenant-wide and never used",
    "score": 1,
    "rationale": "Broad exposure with no offsetting business value."
  },
  {
    "sortOrder": 5,
    "factor": "Web search enabled on knowledge",
    "score": 1,
    "rationale": "Can reach content outside the tenant boundary."
  },
  {
    "sortOrder": 6,
    "factor": "Uses one or more connectors",
    "score": 1,
    "rationale": "Has a path to external or line-of-business data."
  },
  {
    "sortOrder": 7,
    "factor": "Connected to other agents",
    "score": 1,
    "rationale": "Can delegate work, widening the blast radius."
  }
]

export const SHADOW_WATCHLIST: WatchItem[] = [
  {
    "category": "Assistant",
    "vendor": "Anthropic",
    "appName": "Claude Code",
    "posture": "Unsanctioned",
    "softwareMatch": "claude code",
    "vendorMatch": "",
    "processName": "claude.exe",
    "domain": ""
  },
  {
    "category": "Assistant",
    "vendor": "OpenAI",
    "appName": "ChatGPT",
    "posture": "Unsanctioned",
    "softwareMatch": "chatgpt",
    "vendorMatch": "openai",
    "processName": "chatgpt.exe",
    "domain": "chatgpt.com"
  },
  {
    "category": "Assistant",
    "vendor": "Anthropic",
    "appName": "Claude",
    "posture": "Unsanctioned",
    "softwareMatch": "claude",
    "vendorMatch": "anthropic",
    "processName": "",
    "domain": "claude.ai"
  },
  {
    "category": "Assistant",
    "vendor": "Google",
    "appName": "Gemini",
    "posture": "Unsanctioned",
    "softwareMatch": "",
    "vendorMatch": "",
    "processName": "",
    "domain": "gemini.google.com"
  },
  {
    "category": "Assistant",
    "vendor": "Perplexity",
    "appName": "Perplexity",
    "posture": "Unsanctioned",
    "softwareMatch": "perplexity",
    "vendorMatch": "perplexity",
    "processName": "perplexity.exe",
    "domain": "perplexity.ai"
  },
  {
    "category": "Assistant",
    "vendor": "xAI",
    "appName": "Grok",
    "posture": "Unsanctioned",
    "softwareMatch": "",
    "vendorMatch": "",
    "processName": "",
    "domain": "grok.com"
  },
  {
    "category": "Assistant",
    "vendor": "DeepSeek",
    "appName": "DeepSeek",
    "posture": "Unsanctioned",
    "softwareMatch": "",
    "vendorMatch": "",
    "processName": "",
    "domain": "deepseek.com"
  },
  {
    "category": "Assistant",
    "vendor": "Mistral AI",
    "appName": "Le Chat",
    "posture": "Unsanctioned",
    "softwareMatch": "",
    "vendorMatch": "",
    "processName": "",
    "domain": "chat.mistral.ai"
  },
  {
    "category": "Assistant",
    "vendor": "Microsoft",
    "appName": "Microsoft Copilot",
    "posture": "Sanctioned",
    "softwareMatch": "microsoft copilot",
    "vendorMatch": "",
    "processName": "",
    "domain": "copilot.microsoft.com"
  },
  {
    "category": "Coding",
    "vendor": "GitHub",
    "appName": "GitHub Copilot",
    "posture": "Sanctioned",
    "softwareMatch": "github copilot",
    "vendorMatch": "",
    "processName": "copilot.exe",
    "domain": "api.githubcopilot.com"
  },
  {
    "category": "Coding",
    "vendor": "Anysphere",
    "appName": "Cursor",
    "posture": "Unsanctioned",
    "softwareMatch": "cursor",
    "vendorMatch": "anysphere",
    "processName": "cursor.exe",
    "domain": "cursor.com"
  },
  {
    "category": "Coding",
    "vendor": "Codeium",
    "appName": "Windsurf",
    "posture": "Unsanctioned",
    "softwareMatch": "windsurf",
    "vendorMatch": "codeium",
    "processName": "windsurf.exe",
    "domain": "codeium.com"
  },
  {
    "category": "Coding",
    "vendor": "Tabnine",
    "appName": "Tabnine",
    "posture": "Unsanctioned",
    "softwareMatch": "tabnine",
    "vendorMatch": "tabnine",
    "processName": "tabnine.exe",
    "domain": "tabnine.com"
  },
  {
    "category": "Local model",
    "vendor": "Ollama",
    "appName": "Ollama",
    "posture": "Unsanctioned",
    "softwareMatch": "ollama",
    "vendorMatch": "ollama",
    "processName": "ollama.exe",
    "domain": "ollama.com"
  },
  {
    "category": "Local model",
    "vendor": "LM Studio",
    "appName": "LM Studio",
    "posture": "Unsanctioned",
    "softwareMatch": "lm studio",
    "vendorMatch": "lm studio",
    "processName": "lm studio.exe",
    "domain": "lmstudio.ai"
  },
  {
    "category": "Local model",
    "vendor": "Nomic AI",
    "appName": "GPT4All",
    "posture": "Unsanctioned",
    "softwareMatch": "gpt4all",
    "vendorMatch": "nomic",
    "processName": "gpt4all.exe",
    "domain": "gpt4all.io"
  },
  {
    "category": "Local model",
    "vendor": "Msty",
    "appName": "Msty",
    "posture": "Unsanctioned",
    "softwareMatch": "msty",
    "vendorMatch": "msty",
    "processName": "msty.exe",
    "domain": "msty.app"
  },
  {
    "category": "Local model",
    "vendor": "Mintplex Labs",
    "appName": "AnythingLLM",
    "posture": "Unsanctioned",
    "softwareMatch": "anythingllm",
    "vendorMatch": "mintplex",
    "processName": "anythingllm.exe",
    "domain": "anythingllm.com"
  },
  {
    "category": "API endpoint",
    "vendor": "OpenAI",
    "appName": "OpenAI API",
    "posture": "Unsanctioned",
    "softwareMatch": "",
    "vendorMatch": "",
    "processName": "",
    "domain": "api.openai.com"
  },
  {
    "category": "API endpoint",
    "vendor": "Anthropic",
    "appName": "Anthropic API",
    "posture": "Unsanctioned",
    "softwareMatch": "",
    "vendorMatch": "",
    "processName": "",
    "domain": "api.anthropic.com"
  },
  {
    "category": "API endpoint",
    "vendor": "Google",
    "appName": "Gemini API",
    "posture": "Unsanctioned",
    "softwareMatch": "",
    "vendorMatch": "",
    "processName": "",
    "domain": "generativelanguage.googleapis.com"
  },
  {
    "category": "API endpoint",
    "vendor": "Hugging Face",
    "appName": "Hugging Face",
    "posture": "Unsanctioned",
    "softwareMatch": "",
    "vendorMatch": "",
    "processName": "",
    "domain": "huggingface.co"
  }
]
