# CLAUDE.md - Project Context & Directives for Claude Code

## Project Overview
- **Name**: Global Utility SaaS (All-in-One Developer & Professional Utility Workspace)
- **Live URL**: `https://mysaastools.vercel.app`
- **Repository**: `https://github.com/hinshalll/mysaas.git` (branch `main`)
- **Stack**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, Supabase (PostgreSQL, Auth, Quotas), Vercel Serverless Functions.
- **Root Directory for Code**: `ui/` (all Next.js code, packages, components, and API routes live in `ui/`).
- **Obsolete Components**: The Python/FastAPI backend (`api/main.py`, `app.py`) is legacy/deprecated. The architecture is fully unified on Next.js + Vercel serverless API routes.

---

## The 3 Governing Principles for All 28 Tools
Every tool in this platform must fulfill at least one of these principles:
1. **Zero-Cost Client-Side / De-Jargonized**: Runs 100% in-browser via JavaScript/WASM with zero server compute costs, zero file storage, and military-grade privacy. Rebranded with simple, plain-English names (e.g., "Extract Emails & Phones" instead of "Regex Matcher") to capture organic non-technical SEO search traffic.
2. **Novel High-Scope / Uncapped Utility**: Solves real, high-friction pain points that are currently locked behind expensive enterprise paywalls (e.g. Adobe Acrobat), broken by arbitrary file size limits, or missing online without sketchy uploads (e.g., unlimited word-level text diffing, private client-side PDF manipulation, AI output beautification).
3. **Dual-Delivery (Web UI + Developer API)**: Every single tool must exist both as a fast, accessible browser tool AND as an authenticated, rate-limited REST API endpoint (`/api/v1/...`) with dedicated API documentation.

---

## Current Status & Implemented Tools
- **Phase 1 (CSS Refactoring)**: 100% COMPLETE. All pages and components migrated to standardized Tailwind CSS. Zero messy inline `style={{...}}` blocks (retaining only dynamic `oklch` theme tinting where required).
- **Tool Inventory**: Exactly **28 tools** defined in `ui/src/app/config.ts`.
- **Fully Built Tools (3 of 28)**:
  1. `universal-ai-formatter` (`ui/src/app/tools/universal-ai-formatter/FormatterTool.tsx`)
  2. `json` (`ui/src/app/tools/json-formatter-validator/JsonTool.tsx`)
  3. `heic-to-jpg-converter` (`ui/src/app/tools/heic-to-jpg-converter/HeicTool.tsx`)
- **Remaining Tools to Build (25 of 28)**: Currently display `ComingSoonStub.tsx` inside `ui/src/app/tools/[slug]/DynamicToolClient.tsx`.

---

## Tool-by-Tool Development Workflow (Strict What-To-Do)
Do not build tools simultaneously. Work tool-by-tool until each tool is world-class, then move to the next.

For each tool in `ui/src/app/config.ts`:
1. **Build Tool UI Component**:
   - Location: `ui/src/app/tools/[tool-slug]/[ToolName]Tool.tsx`.
   - Use standard Tailwind utility classes matching `ui/src/components/PageStyles.tsx`.
   - Prefer on-device processing (WebAssembly / browser APIs) wherever possible to protect server costs and ensure privacy.
   - Consume global state from `useSaaS()` in `ui/src/context/SaaSContext.tsx` for tier gating, quotas, and theme detection.
2. **Build Serverless Next.js API Route**:
   - Location: `ui/src/app/api/v1/[tool-slug]/route.ts`.
   - Implement input validation, rate limiting, and Supabase usage tracking (`checkAndLogUsage`).
3. **Update API Documentation**:
   - Update `ui/src/app/api/[slug]/page.tsx` and `ui/src/app/api/page.tsx` with request schemas and code snippets (cURL, JavaScript, Python, Go, C#).
4. **Register in Dynamic Router**:
   - Update `ui/src/app/tools/[slug]/DynamicToolClient.tsx` using `next/dynamic` with `ssr: false` to lazy-load the new tool component.
5. **Verify Compilation**:
   - Run `npm run build` inside `ui/`. Ensure 0 compilation errors and clean static prerendering.
6. **Commit & Deploy**:
   - Git stage modified files, commit with clean conventional message, and push to `origin main` to trigger Vercel deployment.
7. **Proceed to Next Tool**.

---

## Remaining 25 Tools Backlog (from `ui/src/app/config.ts`)

### Text & AI (`category: 'text'`)
- [ ] `slug` — **Smart URL Slug Maker** (RECOMMENDED NEXT TOOL: Unicode-safe, SEO-friendly slugs at scale)
- [ ] `tran` — **Transcript Cleaner** (Strip filler, re-punctuate, remove timestamps from SRT/VTT)
- [ ] `conv` — **Entire AI Conversation Formatter** (Export full multi-turn chats with code blocks intact)
- [ ] `diff` — **Unlimited Text Diff** (Word-level diffs that scale to massive documents)

### Developer & Code (`category: 'dev'`)
- [ ] `b64` — **Base64 Encoder / Decoder** (Text, files, data-URIs, streaming)
- [ ] `sql` — **SQL Beautifier** (PostgreSQL, MySQL, SQLite dialect-aware)
- [ ] `flat` — **JSON / YAML / CSV Flattener** (Dot-paths, arrays-to-rows, lossless round-trip)
- [ ] `xlmd` — **Excel ↔ Markdown Tables** (Round-trip without losing formulas)
- [ ] `csv2sql` — **CSV → SQL Generator** (Inferred types, batched INSERTs, schema DDL)

### Files & Data (`category: 'files'`)
- [ ] `mime` — **MIME / File Type Detector** (Magic bytes inspection, not extensions)
- [ ] `zip` — **.zip / .tar Previewer** (Browse archives in-browser without extracting)
- [ ] `csvdr` — **CSV Doctor** (Repair quoting, encoding, line endings)
- [ ] `bank` — **Generic PDF Bank Parser** (Statement → categorized transactions table)
- [ ] `ocr1` — **PDF Scanned Text Extractor** (Layout-aware OCR with column detection)
- [ ] `ocr2` — **Screenshot → Excel / Text** (Table OCR respecting rows and columns)
- [ ] `redact` — **Auto-Redactor (PII Scrubber)** (GDPR-grade PII redacting, on-device)

### Images & Media (`category: 'media'`)
- [ ] `meta` — **Metadata Scrubber** (Strip EXIF, GPS, camera metadata from any image/file)
- [ ] `thumb` — **Ultimate Thumbnail Grabber** (YouTube, Vimeo, TikTok max-res variants)
- [ ] `dup` — **Duplicate Image Finder** (Perceptual hashing algorithm)
- [ ] `qr` — **Custom QR + Logo Maker** (Branded QR codes with logo, custom styling)
- [ ] `subs` — **Subtitle Resyncer** (Drift-correct .srt / .vtt via offset controls)

### Pro Vault (`category: 'pro'`)
- [ ] `pdiff` — **Visual PDF Diff Checker** (Pixel + semantic comparison across versions)
- [ ] `hpdf` — **HTML → Print-Ready PDF** (Bleed, crop marks, CMYK profiles)
- [ ] `batch` — **Batch Processing Engine** (Run tools against multiple files)
- [ ] `hist` — **Saved History & Branded Exports** (Local history presets and branded outputs)

---

## Important Commands & Paths
- **Working directory for dependencies & builds**: `c:\Users\hinsh\Desktop\saas-prototype\ui`
- **Build check**: `cd ui && npm run build`
- **Dev server**: `cd ui && npm run dev`
- **Config file**: `ui/src/app/config.ts`
- **Global Context**: `ui/src/context/SaaSContext.tsx`
- **Dynamic Tool Dispatcher**: `ui/src/app/tools/[slug]/DynamicToolClient.tsx`
