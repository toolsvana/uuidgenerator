# UUID Generator

A browser-based tool that generates RFC 4122 compliant UUIDs (v4). Built with Next.js and runs entirely in your browser.

🔗 **Live Demo:** [UUID Generator](https://toolsvana.com/tool/uuid-generator)

## What it does

This tool generates universally unique identifiers (UUIDs) following RFC 4122 v4 specification. Perfect for databases, APIs, and applications.

## Key features

- Generate RFC 4122 compliant UUIDs
- Bulk generation (1-100 UUIDs)
- Copy individual or all UUIDs
- Works offline
- No data sent to servers

## How to use

1. Set number of UUIDs to generate
2. Click "Generate UUID"
3. Copy the generated UUIDs

## Technical details

Built with Next.js 16, TypeScript, and Tailwind CSS. Uses cryptographically secure random number generation.

## Running locally

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
```

Output directory: `out`
