# log-viewer

A Vue 3 and Vuetify application for uploading and reviewing network event logs in the browser.

## Features

- Upload `.jsonl`, `.ndjson`, or `.json` files.
- Parse one JSON object per line and report invalid or non-object records.
- Normalize Unix and ISO timestamps.
- Display source and destination IP/port pairs.
- Filter events by type:
  - ALERT
  - FLOW
  - DNS
  - HTTP
  - FILEINFO
  - SSH
  - ANOMALY
- Show severity labels and event summaries.
- Paginate log records in a sortable data table.

## Input Format

The application expects JSON Lines content, with each non-empty line containing a JSON object. Suricata-style records are supported, such as:

```json
{
  "timestamp": "2026-12-04T03:12:18.418+05:30",
  "event_type": "alert",
  "src_ip": "192.168.1.10",
  "src_port": 443,
  "dest_ip": "10.0.0.25",
  "dest_port": 52000,
  "severity": 2
}
```

`alert.severity` is preferred when present; otherwise, the top-level `severity` field is used.

## Requirements

- Node.js `22.18.0` or newer Node 24 release (`24.12.0` or newer).
- npm

## Setup

```sh
npm install
npm run dev
```

Vite prints the local development URL after startup.

## Available Scripts

```sh
npm run dev        # Start the Vite development server
npm run build      # Run type checking and create a production build
npm run build-only # Build the application without type checking
npm run preview    # Preview the production build locally
npm run type-check # Run Vue/TypeScript type checking
```

## Technology Stack

- Vue 3
- TypeScript
- Vuetify 4
- Vite 8
