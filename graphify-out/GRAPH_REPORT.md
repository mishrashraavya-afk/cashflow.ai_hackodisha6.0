# Graph Report - Hackodisha6.0  (2026-12-13)

## Corpus Check
- 14 files · ~28,405 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 5, (none) 1)

## Summary
- 304 nodes · 620 edges · 19 communities (16 shown, 3 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- main frontend/script.js
- Handler
- server.py
- simple.js
- audio.js
- personalize.js
- formatCurrency
- renderTransactions
- updateRiskAnalysis
- runFinancialSimulation
- updateDashboardAnalytics
- navigateWorkspace
- api.js
- sendAIMessage
- Throttle
- landingpage/icons.js
- main frontend/icons.js
- landingpage/script.js
- README.md

## God Nodes (most connected - your core abstractions)
1. `Handler` - 27 edges
2. `ApiError` - 20 edges
3. `formatCurrency()` - 19 edges
4. `navigateWorkspace()` - 12 edges
5. `render()` - 11 edges
6. `connect()` - 10 edges
7. `renderTransactions()` - 10 edges
8. `updateFinancialReport()` - 10 edges
9. `el()` - 10 edges
10. `answerBuy()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `create_user()` --calls--> `ApiError`  [EXTRACTED]
  backend/server.py → backend/server.py  _Bridges community 1 → community 2_
- `generateFinancialNotifications()` --calls--> `formatCurrency()`  [EXTRACTED]
  main frontend/script.js → main frontend/script.js  _Bridges community 6 → community 7_
- `renderCashflowChart()` --calls--> `formatCurrency()`  [EXTRACTED]
  main frontend/script.js → main frontend/script.js  _Bridges community 6 → community 10_
- `renderDetectedRisks()` --calls--> `formatCurrency()`  [EXTRACTED]
  main frontend/script.js → main frontend/script.js  _Bridges community 6 → community 8_
- `renderSimulationEvents()` --calls--> `formatCurrency()`  [EXTRACTED]
  main frontend/script.js → main frontend/script.js  _Bridges community 6 → community 11_

## Import Cycles
- None detected.

## Communities (19 total, 3 thin omitted)

### Community 0 - "main frontend/script.js"
Cohesion: 0.03
Nodes (67): aiChatForm, aiChatInput, aiConversation, aiMessages, aiSendBtn, aiStopBtn, aiWelcome, backToLogin (+59 more)

### Community 1 - "Handler"
Cohesion: 0.12
Nodes (9): ApiError, clean_workspace(), entry_rules(), featherless_complete(), Handler, iso_date(), number(), parse_entry() (+1 more)

### Community 2 - "server.py"
Cohesion: 0.10
Nodes (15): connect(), create_user(), drop_session(), hash_password(), init_db(), load_env_file(), load_workspace(), main() (+7 more)

### Community 3 - "simple.js"
Cohesion: 0.26
Nodes (22): addMoney(), answerBuy(), ask(), button(), canBuy(), closeSheet(), confirmEntry(), el() (+14 more)

### Community 4 - "audio.js"
Cohesion: 0.31
Nodes (12): chunk(), makeSpeakButton(), normalise(), pickVoice(), rate(), relabelAll(), scanMessages(), setActive() (+4 more)

### Community 5 - "personalize.js"
Cohesion: 0.30
Nodes (11): applyCategories(), applyNavigationOrder(), applyVisualTheme(), buildMobileNav(), clearPersona(), closeSheet(), ensureCategory(), moreButton() (+3 more)

### Community 6 - "formatCurrency"
Cohesion: 0.20
Nodes (14): animateCurrency(), update(), formatCurrency(), printFinancialReport(), renderReportChart(), renderReportTransactions(), reportText(), reportThemeObserver (+6 more)

### Community 7 - "renderTransactions"
Cohesion: 0.27
Nodes (11): addNotification(), deleteTransaction(), generateFinancialNotifications(), getTransactionCategory(), getTransactionToday(), getTransactionTotals(), initialiseTransactions(), openTransactionModal() (+3 more)

### Community 8 - "updateRiskAnalysis"
Cohesion: 0.29
Nodes (10): addDetectedRisk(), addRiskInsight(), renderDetectedRisks(), renderRiskChart(), renderRiskInsights(), riskText(), riskThemeObserver, updateRiskAnalysis() (+2 more)

### Community 9 - "runFinancialSimulation"
Cohesion: 0.27
Nodes (10): calculateFinancialRisk(), clampRisk(), escapeReportCSV(), exportFinancialCSV(), generateRecurringEvents(), getFinancialReportData(), processFinancialEvents(), runFinancialSimulation() (+2 more)

### Community 10 - "updateDashboardAnalytics"
Cohesion: 0.24
Nodes (10): dashboardThemeObserver, getDashboardColors(), renderCashflowChart(), renderComparisonChart(), renderSimulationChart(), simText(), themeAlpha(), updateDashboardAnalytics() (+2 more)

### Community 11 - "navigateWorkspace"
Cohesion: 0.25
Nodes (9): clearAIConversation(), closeNotificationPanel(), loadSettings(), navigateWorkspace(), renderSimulationEvents(), resetFinancialRecords(), setAIStreamingState(), settingsText() (+1 more)

### Community 12 - "api.js"
Cohesion: 0.43
Nodes (6): api(), enter(), restore(), save(), scheduleSave(), snapshot()

### Community 13 - "sendAIMessage"
Cohesion: 0.39
Nodes (8): aiText(), appendAIMessage(), buildAIFinancialContext(), buildAISystemPrompt(), checkAIConnection(), sendAIMessage(), processStreamLine(), showAIThinking()

### Community 15 - "landingpage/icons.js"
Cohesion: 0.83
Nodes (3): convert(), scan(), svg()

### Community 16 - "main frontend/icons.js"
Cohesion: 0.83
Nodes (3): convert(), scan(), svg()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Handler` connect `Handler` to `server.py`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `render()` (e.g. with `canBuy()` and `hide()`) actually correct?**
  _`render()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `main frontend/script.js` be split into smaller, more focused modules?**
  _Cohesion score 0.02564102564102564 - nodes in this community are weakly interconnected._
- **Why does `ApiError` connect `Handler` to `server.py`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **Should `Handler` be split into smaller, more focused modules?**
  _Cohesion score 0.12317073170731707 - nodes in this community are weakly interconnected._
- **Why does `Throttle` connect `Throttle` to `server.py`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **Should `server.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10338680926916222 - nodes in this community are weakly interconnected._