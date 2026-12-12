# Graph Report - Hackodisha6.0  (2026-12-13)

## Corpus Check
- 21 files · ~37,585 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .css 5, (none) 2)

## Summary
- 463 nodes · 942 edges · 26 communities (23 shown, 3 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4e5c1524`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- main frontend/script.js
- Handler
- server.py
- simple.js
- audio.js
- personalize.js
- updateFinancialReport
- renderTransactions
- updateRiskAnalysis
- runFinancialSimulation
- formatCurrency
- navigateWorkspace
- api.js
- sendAIMessage
- SharedThrottle
- landingpage/icons.js
- main frontend/icons.js
- landingpage/script.js
- For developers
- services
- gnani.js
- vercel.json
- account.js
- main frontend/motion.js
- updateFinancialPreview

## God Nodes (most connected - your core abstractions)
1. `Handler` - 44 edges
2. `ApiError` - 28 edges
3. `connect()` - 23 edges
4. `formatCurrency()` - 19 edges
5. `For developers` - 14 edges
6. `navigateWorkspace()` - 12 edges
7. `save()` - 11 edges
8. `render()` - 11 edges
9. `SharedThrottle` - 10 edges
10. `renderTransactions()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `create_user()` --calls--> `is_duplicate()`  [EXTRACTED]
  backend/server.py → backend/db.py
- `create_user()` --calls--> `connect()`  [EXTRACTED]
  backend/server.py → backend/db.py
- `load_workspace()` --calls--> `connect()`  [EXTRACTED]
  backend/server.py → backend/db.py
- `set_recovery_code()` --calls--> `connect()`  [EXTRACTED]
  backend/server.py → backend/db.py
- `use_quota()` --calls--> `connect()`  [EXTRACTED]
  backend/server.py → backend/db.py

## Import Cycles
- None detected.

## Communities (26 total, 3 thin omitted)

### Community 0 - "main frontend/script.js"
Cohesion: 0.03
Nodes (67): aiChatForm, aiChatInput, aiConversation, aiMessages, aiSendBtn, aiStopBtn, aiWelcome, backToLogin (+59 more)

### Community 1 - "Handler"
Cohesion: 0.08
Nodes (19): ApiError, clean_workspace(), create_user(), entry_rules(), featherless_complete(), Handler, iso_date(), load_workspace() (+11 more)

### Community 2 - "server.py"
Cohesion: 0.06
Nodes (23): handler, backup(), decode(), encode(), restore(), Conn, connect(), database_url() (+15 more)

### Community 3 - "simple.js"
Cohesion: 0.26
Nodes (22): addMoney(), answerBuy(), ask(), button(), canBuy(), closeSheet(), confirmEntry(), el() (+14 more)

### Community 4 - "audio.js"
Cohesion: 0.31
Nodes (13): chunk(), makeSpeakButton(), normalise(), pickVoice(), rate(), relabelAll(), scanMessages(), setActive() (+5 more)

### Community 5 - "personalize.js"
Cohesion: 0.30
Nodes (11): applyCategories(), applyNavigationOrder(), applyVisualTheme(), buildMobileNav(), clearPersona(), closeSheet(), ensureCategory(), moreButton() (+3 more)

### Community 6 - "updateFinancialReport"
Cohesion: 0.38
Nodes (7): printFinancialReport(), renderReportChart(), renderReportTransactions(), reportText(), reportThemeObserver, setReportValue(), updateFinancialReport()

### Community 7 - "renderTransactions"
Cohesion: 0.27
Nodes (11): addNotification(), deleteTransaction(), generateFinancialNotifications(), getTransactionCategory(), getTransactionToday(), getTransactionTotals(), initialiseTransactions(), openTransactionModal() (+3 more)

### Community 8 - "updateRiskAnalysis"
Cohesion: 0.27
Nodes (10): addDetectedRisk(), addRiskInsight(), renderDetectedRisks(), renderRiskInsights(), riskText(), riskThemeObserver, updateAIContext(), updateRiskAnalysis() (+2 more)

### Community 9 - "runFinancialSimulation"
Cohesion: 0.38
Nodes (7): calculateFinancialRisk(), clampRisk(), escapeReportCSV(), exportFinancialCSV(), generateRecurringEvents(), getFinancialReportData(), processFinancialEvents()

### Community 10 - "formatCurrency"
Cohesion: 0.17
Nodes (20): animateCurrency(), update(), closeNotificationPanel(), dashboardThemeObserver, formatCurrency(), getDashboardColors(), navigateWorkspace(), renderCashflowChart() (+12 more)

### Community 11 - "navigateWorkspace"
Cohesion: 0.33
Nodes (6): clearAIConversation(), loadSettings(), resetFinancialRecords(), setAIStreamingState(), settingsText(), updateSettingsTheme()

### Community 12 - "api.js"
Cohesion: 0.31
Nodes (15): api(), apply(), clearPending(), enter(), forget(), merge(), mergeList(), readPending() (+7 more)

### Community 13 - "sendAIMessage"
Cohesion: 0.39
Nodes (8): aiText(), appendAIMessage(), buildAIFinancialContext(), buildAISystemPrompt(), checkAIConnection(), sendAIMessage(), processStreamLine(), showAIThinking()

### Community 15 - "landingpage/icons.js"
Cohesion: 0.83
Nodes (3): convert(), scan(), svg()

### Community 16 - "main frontend/icons.js"
Cohesion: 0.83
Nodes (3): convert(), scan(), svg()

### Community 18 - "For developers"
Cohesion: 0.07
Nodes (26): API, Architecture, Backups, CashFlow AI, Demo or account?, Deploy on Render, Deploy on Vercel, Featherless AI (+18 more)

### Community 19 - "services"
Cohesion: 0.09
Nodes (21): databases, ipAllowList, name, plan, region, fromDatabase, key, sync (+13 more)

### Community 20 - "gnani.js"
Cohesion: 0.24
Nodes (6): base64(), batches(), Recognition, speak(), stop(), toWav()

### Community 21 - "vercel.json"
Cohesion: 0.20
Nodes (9): includeFiles, maxDuration, framework, functions, api/index.py, outputDirectory, regions, rewrites (+1 more)

### Community 22 - "account.js"
Cohesion: 0.73
Nodes (5): action(), dialog(), el(), labelled(), showCode()

### Community 23 - "main frontend/motion.js"
Cohesion: 0.83
Nodes (3): play(), queue(), visible()

### Community 24 - "updateFinancialPreview"
Cohesion: 0.67
Nodes (3): updateFinancialPreview(), updateFinancialRisk(), updateForecastGraph()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Handler` connect `Handler` to `server.py`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `main frontend/script.js` be split into smaller, more focused modules?**
  _Cohesion score 0.02564102564102564 - nodes in this community are weakly interconnected._
- **Why does `connect()` connect `server.py` to `Handler`, `SharedThrottle`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `Handler` be split into smaller, more focused modules?**
  _Cohesion score 0.07525150905432595 - nodes in this community are weakly interconnected._
- **Why does `ApiError` connect `Handler` to `server.py`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Should `server.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06440677966101695 - nodes in this community are weakly interconnected._
- **Should `For developers` be split into smaller, more focused modules?**
  _Cohesion score 0.07407407407407407 - nodes in this community are weakly interconnected._