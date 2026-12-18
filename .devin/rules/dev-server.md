---
trigger: always_on
---

# Devin Rule: Dev Server Management

## Trigger
- Applies whenever an AI agent is about to start a dev server for this project.

## Actions
Before starting any dev server, ALWAYS check first whether one is already running
for this project. Never take the initiative to start a new dev server on a new
port, and NEVER kill a PID that is holding the port this project normally uses.

Procedure to follow before starting a dev server:

1. Check the listening ports for this project's default dev port
   (Website: **4321**). On Windows:
   `netstat -ano | findstr "LISTENING" | findstr ":4321"`
2. If a process is already listening on that port, resolve the PID to its
   command line to confirm it belongs to THIS project:
   `powershell -Command "Get-CimInstance Win32_Process -Filter 'ProcessId=<pid>' | Select-Object ProcessId, CommandLine | Format-List"`
3. If the PID belongs to this project's dev server:
   - DO NOT start a new dev server.
   - DO NOT kill the existing process.
   - Reuse it. The dev server already has the latest code via HMR (Vite).
4. If you need stdout/stderr output from that dev server:
   - First check whether the terminal running it is visible in the IDE
     (look for open terminals in the IDE before spawning your own).
   - If you cannot access it, ASK the user to give you access to the
     terminal that is already running, instead of restarting the server.
5. Only start a new dev server if:
   - No process is listening on the default port, AND
   - The user has confirmed it is OK to start one.

## Enforcement
- AI agent MUST check port 4321 before running `pnpm run dev`.
- AI agent MUST NOT kill a PID holding port 4321 without explicit user instruction.
- AI agent MUST NOT start a second `pnpm run dev` instance (port conflict).
- If the agent started `pnpm run dev` only to verify something, it MUST stop it
  when done. The user's dev server must never be killed without asking.

## Vite cache corruption — signature and cure (verified 2026-12-18)

The dev server can enter a zombie state: every route serves the vite error
overlay ("The file does not exist at …/node_modules/.vite/deps_ssr/… which is
in the optimize deps directory") or HTTP 500. Verified empirically: the server
NEVER self-heals — not even if the missing files are restored; only a full
restart cures it.

Cause: upstream vite cold-start race (vitejs/vite#22432, open) × restart
frequency × Windows file-locking during cache re-optimization — stochastic,
not reproducible on demand, no fix in our control. `astro build`,
`astro check` and the spec harness are all verified INNOCENT — never blame
or work around them.

Cure (accepted operational procedure, user decision 2026-12-18):
1. kill the dev server process
2. delete `node_modules/.vite` — a regenerable cache, deleting is never destructive
3. restart `pnpm run dev`

Agent discipline: verification NEVER needs the user's dev server — the harness
(`specs/support/server-setup.mjs`) reuses :4321 only when healthy (HTTP 200),
else boots an ephemeral server with an isolated vite cache in the system temp.
Agents MUST NOT boot ad-hoc dev servers for verification, and MUST NOT wipe
`node_modules/.vite` under a healthy running server.
