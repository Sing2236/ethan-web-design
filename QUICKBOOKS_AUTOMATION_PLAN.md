# QuickBooks Automation Plan

## 1. QuickBooks Pricing Overview (First‑time User)
| Plan | Monthly Price (USD) | Key Features |
|------|---------------------|--------------|
| **Simple Start** | **$25** | Income/Expense tracking, invoicing, basic reporting |
| **Essentials** | **$50** | All Simple Start features + bill management, time tracking, multi‑user (up to 3) |
| **Plus** | **$80** | All Essentials features + inventory, project profitability, multi‑user (up to 5) |
| **Advanced** (optional) | **$200** | All Plus features + custom user permissions, advanced reporting, accountant access |

**Typical Setup Cost** – No mandatory setup fee from Intuit, but consultants (including you) often charge a one‑time fee for configuration.  A reasonable range is **$200‑$500** depending on complexity.

## 2. Full‑Stack Automation Blueprint Using Claude
### 2.1. Goals
1. **Zero‑out** monthly workbooks so the Profit & Loss (P&L) statement always starts at $0.\
2. **Auto‑populate** transactions (invoices, expenses, payroll) from your SaaS tools (e.g., Stripe, Gusto).\
3. **Generate** a clean P&L report and email it to stakeholders.
4. **Provide** a sandbox (test) QuickBooks company file for demos.

### 2.2. High‑Level Architecture
```
[Client UI] → (Next.js Studio) → API Layer (Node/TS) → Claude (LLM) → QuickBooks Online API
```
* **Next.js Studio** (already in the repository) will host a small admin page where you can trigger automation runs.\
* **Claude Integration** – Use the Claude API (see `CLAUDE.md`) to generate the JSON payloads QuickBooks expects for journal entries, invoices, etc.\
* **QuickBooks Online (QBO) API** – OAuth2 integration using the `@intuit/oauth` and `@intuit/qb` SDKs (or plain REST).

### 2.3. Step‑by‑Step Implementation
#### Step 1 – Obtain QuickBooks API Credentials
1. Sign up for an Intuit Developer account.
2. Create a new **QuickBooks Online** app.
3. Record **Client ID**, **Client Secret**, and set the **Redirect URI** to `https://your‑site.com/api/qbo/callback`.
4. Enable the required scopes: `com.intuit.quickbooks.accounting`, `openid`, `profile`, `email`.

#### Step 2 – Add OAuth2 Flow to the Studio
1. Install SDK: `npm i @intuit/oauth @intuit/qb`.
2. Create `/app/api/qbo/auth/route.ts` to start the auth flow (redirect to Intuit).\
3. Create `/app/api/qbo/callback/route.ts` to exchange the code for access/refresh tokens and store them securely (e.g., in Vercel KV or a encrypted DB).
4. Add a **Studio Settings** page (`app/studio/qbo/page.tsx`) to display connection status and re‑authorize.

#### Step 3 – Build Claude Prompt Templates
Create a folder `lib/claude/prompts/` with files like:
* `zero_out_workbook.prompt.txt`
* `create_journal_entry.prompt.txt`
* `generate_pl_report.prompt.txt`
Each prompt receives dynamic variables (company name, date range, transaction list) and returns a **JSON** that matches QuickBooks API schema.

#### Step 4 – Write a Wrapper Service
File: `lib/qbo/automation.ts`
```ts
import { ClaudeClient } from '@/lib/claude/client';
import { QBOClient } from '@/lib/qbo/client';

export async function zeroOutWorkbook(companyId: string, period: string) {
  // 1️⃣ Pull current balances via QBO API
  const balances = await QBOClient.getBalanceSheet(companyId, period);

  // 2️⃣ Build prompt for Claude
  const prompt = await Deno.readTextFile('lib/claude/prompts/zero_out_workbook.prompt.txt');
  const response = await ClaudeClient.run(prompt, { balances, period });

  // 3️⃣ Claude returns an array of journal entries (debits/credits)
  const entries = JSON.parse(response);

  // 4️⃣ Submit each entry to QBO
  for (const entry of entries) {
    await QBOClient.createJournalEntry(companyId, entry);
  }
}
```
* Similar functions for **populateFromStripe**, **populateFromGusto**, **generatePLReport**.

#### Step 5 – Schedule / Trigger Automation
* **Manual trigger** – Add a button in the Studio UI (`Zero‑Out & Refresh P&L`).\
* **Automatic trigger** – Use Vercel Cron (`/api/cron/qbo-sync`) that runs nightly.

#### Step 6 – Generate & Deliver P&L Report
1. Call QBO API to fetch the Profit & Loss for the period.
2. Pass raw numbers to a Claude prompt that formats a **markdown** report with charts.
3. Email the report using an SMTP service (e.g., SendGrid) or the built‑in Vercel email.

#### Step 7 – Test Environment (Sandbox)
1. In the Intuit Developer portal, create a **sandbox company** (free).\
2. Store its **sandbox** client‑ID/secret in a separate `.env.test` file.\
3. Duplicate the OAuth flow using a `?env=test` query param to switch tokens.
4. Provide a **Demo Studio** page (`/studio/demo`) that points to the sandbox and shows a live run of the automation.
5. Include a **reset button** that deletes all journal entries via the QBO API (sandbox only) so you can start fresh for each client meeting.

## 3. Deliverable to the Client
| Section | Description |
|---------|-------------|
| **Pricing Overview** | Transparent monthly subscription options + estimated implementation fee. |
| **Setup Checklist** | OAuth2 connection, API keys, user permissions, initial data import. |
| **Automation Flow Diagram** | Visual of Claude → QBO → Email pipeline. |
| **Demo Sandbox Access** | Link to sandbox company with credentials and a short video walkthrough. |
| **Ongoing Support** | Monthly monitoring, quarterly review, optional custom report add‑ons. |

---
### Quick Reference Commands (for you)
```bash
# Install QuickBooks SDKs
npm i @intuit/oauth @intuit/qb

# Generate Claude client (uses .openai/hosting.json)
npm run generate:claude  # hypothetical script – you can just import the client.

# Run a manual zero‑out (development)
node -e "import('./lib/qbo/automation').then(m=>m.zeroOutWorkbook('1234567890','2024-09'))"

# Deploy test sandbox env
cp .env.example .env.test
# edit .env.test with sandbox keys
```

---
### Next Steps for You
1. **Create** the QuickBooks developer app and obtain credentials.\
2. **Add** the OAuth endpoints to the repository.\
3. **Copy** the prompt templates into `lib/claude/prompts/`.\
4. **Implement** the wrapper service (`automation.ts`).\
5. **Configure** a Vercel Cron job for nightly sync.\
6. **Prepare** the demo sandbox and record a short walkthrough video.

---
*Prepared by the HDD code‑assistant, leveraging Claude integration for AI‑driven bookkeeping automation.*