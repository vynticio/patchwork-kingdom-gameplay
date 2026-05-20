# Plan 08 — Online Multiplayer

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add an online multiplayer mode where players join a shared game session from their own devices. The host creates a room, shares a code, and players join. All existing couch and solo modes are preserved as client-only paths.

**Architecture:**
- Migrate from Vite to Next.js 14 App Router (enables API routes for session management)
- Room state lives server-side; clients sync via WebSocket (or Partykit for managed WS)
- Game logic engine (engine/, store/) is unchanged — the server runs the same reducer
- New `mode` field in state: `'solo' | 'couch' | 'online'`
- Online mode: votes, deductions, and state changes are submitted as API calls; state is pushed to all room clients

**Dependency:** Plan 05 (Game Modes) should be stable before this — the session model maps directly to how modes are defined.

**Complexity note:** This is the largest plan in the roadmap. Break into sub-milestones and ship each independently. The migration to Next.js (OM-1) is the critical blocker for everything else.

---

## Sub-Milestones

| Task | Title | Ships Independently? |
|------|-------|---------------------|
| OM-1 | Vite → Next.js migration | Yes — zero feature change |
| OM-2 | Game mode selector (solo / couch / online) | Yes — just UI |
| OM-3 | Room session API | Yes — backend only |
| OM-4 | Host flow | Depends on OM-3 |
| OM-5 | Join flow | Depends on OM-3 |
| OM-6 | Online game loop | Depends on OM-4 + OM-5 |
| OM-7 | Reconnect + error handling | Depends on OM-6 |

---

## Task OM-1: Migrate from Vite to Next.js App Router

**Context:** Vite serves a static SPA. Next.js App Router gives us API routes for session management without adding a separate backend process. This migration touches the build config but not the React component tree.

**Step 1: Install Next.js alongside existing deps**

```bash
bun add next@14 react react-dom
bun add -d @types/react @types/react-dom @types/node
```

**Step 2: Remove Vite**

```bash
bun remove vite @vitejs/plugin-react
rm vite.config.ts
```

**Step 3: Create `next.config.ts`**

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Preserve absolute imports from src/
  experimental: {
    serverComponentsExternalPackages: [],
  },
}

export default nextConfig
```

**Step 4: Create `app/` directory structure**

Next.js App Router uses `app/` at the project root (alongside `src/`).

```
app/
  layout.tsx     ← root HTML shell
  page.tsx       ← renders the existing App.tsx as a client component
  globals.css    ← move from src/index.css
  api/
    rooms/
      route.ts   ← Task OM-3
```

**Step 5: Create `app/layout.tsx`**

```typescript
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Patchwork Kingdom',
  description: 'A Causal History of American Healthcare',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

**Step 6: Create `app/page.tsx`**

```typescript
'use client'

import dynamic from 'next/dynamic'

// Defer client-only game bundle — avoids SSR issues with game state
const Game = dynamic(() => import('../src/App').then(m => ({ default: m.App })), { ssr: false })

export default function Home() {
  return <Game />
}
```

**Step 7: Update `package.json` scripts**

```json
{
  "scripts": {
    "dev": "next dev --port 3000",
    "build": "next build",
    "start": "next start",
    "preview": "next start"
  }
}
```

**Step 8: Move `src/index.css` → `app/globals.css`**

Update the import path in `app/layout.tsx` accordingly.

**Step 9: Update `tsconfig.json`**

Next.js needs specific settings:
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**Step 10:** Verify the migration builds and runs:

```bash
bun run dev
```

Open http://localhost:3000. All existing game phases should work identically.

```bash
bun run build
```

Expected: 0 errors, successful build.

**Step 11:** Commit:
```bash
git add .
git commit -m "feat(online): migrate from Vite to Next.js App Router (zero feature change)"
```

---

## Task OM-2: Add game mode selector to landing

**Context:** Before the game starts, players choose: Solo (1 player, solo device), Couch (2–3 players, one device), or Online (multi-device, shared room). This replaces the current default-to-couch behavior.

**Step 1: Add `mode` to `GameState` in `src/types/index.ts`**

```typescript
export type GameMode = 'solo' | 'couch' | 'online'

// In GameState:
mode: GameMode
roomCode: string | null    // set when in online mode
```

**Step 2: Add `SET_GAME_MODE` action**

```typescript
| { type: 'SET_GAME_MODE'; mode: GameMode }

case 'SET_GAME_MODE':
  return { ...state, mode: action.mode }
```

**Step 3: Create `src/components/ModeSelect.tsx`**

A simple screen with 3 cards — shown before ERA_INTRO:

```typescript
export function ModeSelect() {
  const { dispatch, t } = useGame()

  const modes = [
    {
      id: 'solo' as const,
      label: t('mode_solo_label'),
      desc: t('mode_solo_desc'),
      icon: '🧠',
    },
    {
      id: 'couch' as const,
      label: t('mode_couch_label'),
      desc: t('mode_couch_desc'),
      icon: '🛋️',
    },
    {
      id: 'online' as const,
      label: t('mode_online_label'),
      desc: t('mode_online_desc'),
      icon: '🌐',
    },
  ]

  return (
    <div className="min-h-screen bg-ink-950 flex flex-col items-center justify-center px-4">
      <h1 className="font-mono text-2xl font-bold text-white mb-2">{t('mode_select_title')}</h1>
      <p className="font-mono text-sm text-ink-400 mb-10">{t('mode_select_subtitle')}</p>
      <div className="space-y-4 w-full max-w-md">
        {modes.map(m => (
          <button
            key={m.id}
            onClick={() => dispatch({ type: 'SET_GAME_MODE', mode: m.id })}
            className="w-full flex items-center gap-5 p-5 border border-ink-700 bg-ink-900 hover:border-amber-500 hover:bg-amber-950/20 text-left transition-colors"
          >
            <span className="text-3xl">{m.icon}</span>
            <div>
              <div className="font-mono text-sm font-bold text-white">{m.label}</div>
              <div className="font-mono text-xs text-ink-400 mt-0.5">{m.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
```

**Step 4:** Add a `MODE_SELECT` phase and wire it into the state machine. On `RESTART_GAME`, return to `MODE_SELECT` instead of `ERA_INTRO`.

**Step 5:** Add i18n strings:
```typescript
// en
mode_select_title: 'How Are You Playing?',
mode_select_subtitle: 'Choose a mode. You can change it by restarting.',
mode_solo_label: 'Solo',
mode_solo_desc: 'One player, one device. Make history alone.',
mode_couch_label: 'Couch Co-op',
mode_couch_desc: 'Two or three players, one device. Pass and play.',
mode_online_label: 'Online',
mode_online_desc: 'Each player on their own device. Host creates a room.',

// he
mode_select_title: 'איך אתה משחק?',
mode_select_subtitle: 'בחר מצב. ניתן לשנות על ידי הפעלה מחדש.',
mode_solo_label: 'ביחיד',
mode_solo_desc: 'שחקן אחד, מכשיר אחד. עשה היסטוריה לבד.',
mode_couch_label: 'קאוץ\' קואופ',
mode_couch_desc: 'שניים או שלושה שחקנים, מכשיר אחד. העבר ושחק.',
mode_online_label: 'אונליין',
mode_online_desc: 'כל שחקן על המכשיר שלו. המארח יוצר חדר.',
```

**Step 6:** Type-check and commit:
```bash
bun run build
git add src/
git commit -m "feat(online): add game mode selector (solo / couch / online)"
```

---

## Task OM-3: Room session API

**Context:** Online sessions need a server-side room registry. Each room stores: room code, current game state, list of connected players. Rooms expire after 2 hours of inactivity.

**File:** `app/api/rooms/route.ts`

Use Next.js API routes + an in-memory store (suitable for prototyping; swap to Redis/Upstash for production).

**Step 1:** Create the in-memory room store:

```typescript
// app/api/rooms/store.ts (imported by route handlers)
import type { GameState } from '../../../src/types'

export interface Room {
  code: string
  state: GameState
  players: { id: string; name: string; deviceId: string }[]
  createdAt: number
  lastActivityAt: number
}

// Module-level store (resets on server restart — acceptable for prototype)
export const rooms = new Map<string, Room>()

export function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  return Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

export function pruneExpiredRooms() {
  const TWO_HOURS = 2 * 60 * 60 * 1000
  for (const [code, room] of rooms.entries()) {
    if (Date.now() - room.lastActivityAt > TWO_HOURS) rooms.delete(code)
  }
}
```

**Step 2:** Create `app/api/rooms/route.ts` (POST = create room):

```typescript
import { NextResponse } from 'next/server'
import { rooms, generateRoomCode, pruneExpiredRooms } from './store'
import { initialState } from '../../../src/store/gameReducer'

export async function POST() {
  pruneExpiredRooms()
  let code = generateRoomCode()
  while (rooms.has(code)) code = generateRoomCode()

  rooms.set(code, {
    code,
    state: { ...initialState, mode: 'online', roomCode: code },
    players: [],
    createdAt: Date.now(),
    lastActivityAt: Date.now(),
  })

  return NextResponse.json({ code })
}
```

**Step 3:** Create `app/api/rooms/[code]/route.ts` (GET = fetch room state, PATCH = dispatch action):

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { rooms } from '../store'
import { gameReducer } from '../../../../src/store/gameReducer'
import type { GameAction } from '../../../../src/store/gameReducer'

export async function GET(_req: NextRequest, { params }: { params: { code: string } }) {
  const room = rooms.get(params.code.toUpperCase())
  if (!room) return NextResponse.json({ error: 'Room not found' }, { status: 404 })
  return NextResponse.json({ state: room.state, players: room.players })
}

export async function PATCH(req: NextRequest, { params }: { params: { code: string } }) {
  const room = rooms.get(params.code.toUpperCase())
  if (!room) return NextResponse.json({ error: 'Room not found' }, { status: 404 })

  const body = await req.json() as { action: GameAction }
  room.state = gameReducer(room.state, body.action)
  room.lastActivityAt = Date.now()

  return NextResponse.json({ state: room.state })
}
```

**Step 4:** Create `app/api/rooms/[code]/join/route.ts` (POST = join room):

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { rooms } from '../../store'
import { playerColors } from '../../../../../src/data/playerConfig'

export async function POST(req: NextRequest, { params }: { params: { code: string } }) {
  const room = rooms.get(params.code.toUpperCase())
  if (!room) return NextResponse.json({ error: 'Room not found' }, { status: 404 })
  if (room.players.length >= 3) return NextResponse.json({ error: 'Room is full' }, { status: 400 })

  const { name, deviceId } = await req.json() as { name: string; deviceId: string }
  const existingPlayer = room.players.find(p => p.deviceId === deviceId)
  if (existingPlayer) return NextResponse.json({ player: existingPlayer, state: room.state })

  const player = {
    id: `p${room.players.length + 1}`,
    name,
    deviceId,
    color: playerColors[room.players.length],
  }
  room.players.push(player)
  room.lastActivityAt = Date.now()

  return NextResponse.json({ player, state: room.state })
}
```

**Step 5:** Type-check and commit:
```bash
bun run build
git add app/api/
git commit -m "feat(online): room session API — create, join, dispatch actions"
```

---

## Task OM-4: Host flow

The host creates a room, sees the room code, waits for players to join, then starts the game.

**Step 1:** Create `src/components/HostLobby.tsx`

```typescript
import { useState, useEffect } from 'react'
import { useGame } from '../store/GameContext'

export function HostLobby() {
  const { state, dispatch, t } = useGame()
  const [players, setPlayers] = useState<{ id: string; name: string }[]>([])
  const [error, setError] = useState<string | null>(null)

  // Poll for room players every 2 seconds
  useEffect(() => {
    if (!state.roomCode) return
    const interval = setInterval(async () => {
      const res = await fetch(`/api/rooms/${state.roomCode}`)
      if (res.ok) {
        const data = await res.json()
        setPlayers(data.players)
      }
    }, 2000)
    return () => clearInterval(interval)
  }, [state.roomCode])

  const startGame = () => {
    dispatch({ type: 'ADVANCE_FROM_MODE_SELECT' })  // moves to ERA_INTRO
  }

  return (
    <div className="min-h-screen bg-ink-950 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-1">
          {t('host_room_label')}
        </div>
        <div className="font-mono text-6xl font-bold text-amber-500 mb-8 tracking-widest">
          {state.roomCode}
        </div>
        <div className="font-mono text-sm text-ink-400 mb-6">{t('host_share_code')}</div>

        <div className="bg-ink-900 border border-ink-700 p-4 mb-6">
          <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-3">
            {t('host_players_waiting')} ({players.length}/3)
          </div>
          {players.length === 0 ? (
            <div className="font-mono text-xs text-ink-600">{t('host_no_players_yet')}</div>
          ) : (
            players.map(p => (
              <div key={p.id} className="font-mono text-sm text-white py-1">{p.name}</div>
            ))
          )}
        </div>

        <button
          onClick={startGame}
          disabled={players.length < 1}
          className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {t('host_start_game')} →
        </button>
      </div>
    </div>
  )
}
```

**Step 2:** Wire `HOST_LOBBY` into the state machine and `App.tsx` phase router.

When user selects "Online" mode, they see a choice: "Create Room" or "Join Room." Selecting "Create Room" calls `POST /api/rooms`, stores the returned code in state, and moves to `HOST_LOBBY` phase.

**Step 3:** Add i18n strings:
```typescript
// en
host_room_label: 'Your Room Code',
host_share_code: 'Share this code with other players so they can join.',
host_players_waiting: 'Players in room',
host_no_players_yet: 'Waiting for players to join…',
host_start_game: 'Start the Game',
host_create_room: 'Create a Room',
host_join_room: 'Join a Room',

// he
host_room_label: 'קוד החדר שלך',
host_share_code: 'שתף קוד זה עם שחקנים אחרים כדי שיוכלו להצטרף.',
host_players_waiting: 'שחקנים בחדר',
host_no_players_yet: 'ממתין לשחקנים שיצטרפו…',
host_start_game: 'התחל את המשחק',
host_create_room: 'צור חדר',
host_join_room: 'הצטרף לחדר',
```

**Step 4:** Type-check and commit:
```bash
bun run build
git add src/components/HostLobby.tsx src/i18n/index.ts src/store/gameReducer.ts
git commit -m "feat(online): host lobby — create room, share code, wait for players"
```

---

## Task OM-5: Join flow

**Step 1:** Create `src/components/JoinLobby.tsx`

A form where the joining player enters the room code and their name. On submit, calls `POST /api/rooms/[code]/join`. On success, moves to `JOINED_LOBBY` phase (waiting for host to start).

```typescript
export function JoinLobby() {
  const { dispatch, t } = useGame()
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [joining, setJoining] = useState(false)

  // Generate a stable device ID in localStorage
  const deviceId = useMemo(() => {
    let id = localStorage.getItem('pk_device_id')
    if (!id) { id = crypto.randomUUID(); localStorage.setItem('pk_device_id', id) }
    return id
  }, [])

  const join = async () => {
    setJoining(true)
    setError(null)
    const res = await fetch(`/api/rooms/${code.toUpperCase()}/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, deviceId }),
    })
    if (!res.ok) {
      const data = await res.json()
      setError(data.error ?? t('join_error_generic'))
      setJoining(false)
      return
    }
    const { player, state: roomState } = await res.json()
    dispatch({ type: 'JOIN_ROOM', roomCode: code.toUpperCase(), playerId: player.id, roomState })
    setJoining(false)
  }

  // ... render form with code input, name input, join button, error display
}
```

**Step 2:** Add `JOIN_ROOM` action to the reducer:
```typescript
| { type: 'JOIN_ROOM'; roomCode: string; playerId: string; roomState: GameState }

case 'JOIN_ROOM':
  return {
    ...action.roomState,
    mode: 'online',
    roomCode: action.roomCode,
    myPlayerId: action.playerId,  // need myPlayerId in GameState for self-identification
    phase: 'JOINED_LOBBY',
  }
```

Add `myPlayerId: string | null` to `GameState`.

**Step 3:** Create `src/components/JoinedLobby.tsx`

Polls the room state every 2s. When host starts (room state phase changes to something beyond `HOST_LOBBY`), the joining client syncs and renders the appropriate game phase.

**Step 4:** Type-check and commit:
```bash
bun run build
git add src/components/JoinLobby.tsx src/components/JoinedLobby.tsx src/store/gameReducer.ts src/types/index.ts
git commit -m "feat(online): join flow — enter code, join room, wait for host"
```

---

## Task OM-6: Online game loop

**Context:** In online mode, every player action (vote, deduction answer, glossary term click) must be dispatched to the server and the resulting state synced to all clients. Each client renders based on the server state.

**Step 1:** Create `src/hooks/useOnlineSync.ts`

A hook that patches action dispatch in online mode to go through the server:

```typescript
import { useCallback } from 'react'
import type { GameAction } from '../store/gameReducer'
import type { GameState } from '../types'

export function useOnlineSync(roomCode: string | null) {
  const dispatchOnline = useCallback(async (action: GameAction): Promise<GameState | null> => {
    if (!roomCode) return null
    const res = await fetch(`/api/rooms/${roomCode}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    })
    if (!res.ok) return null
    const data = await res.json()
    return data.state as GameState
  }, [roomCode])

  return { dispatchOnline }
}
```

**Step 2:** In online mode, `GameContext.tsx` wraps `dispatch` to:
1. Apply the action locally (optimistic update)
2. Send to server via `dispatchOnline`
3. On response, sync canonical server state (`SYNC_STATE` action)

```typescript
| { type: 'SYNC_STATE'; serverState: GameState }

case 'SYNC_STATE':
  return action.serverState
```

**Step 3:** All joining clients poll `GET /api/rooms/[code]` every 1.5 seconds and dispatch `SYNC_STATE` when the server state differs from local state (use a `stateVersion` counter or compare key fields).

**Step 4:** Per-player screen gating in online mode:

In online mode, the DILEMMA_VOTE screen only shows the vote UI if `state.myPlayerId === currentVoter.id`. Other clients see a "Waiting for [Player]" screen. After voting, the server state advances and all clients sync.

**Step 5:** Type-check and commit:
```bash
bun run build
git add src/hooks/useOnlineSync.ts src/store/GameContext.tsx src/store/gameReducer.ts
git commit -m "feat(online): online game loop — server-dispatched actions, state polling, screen gating"
```

---

## Task OM-7: Reconnect and error handling

**Step 1:** On page load in online mode, check `localStorage` for `pk_room_code` and `pk_device_id`. If both exist, attempt to rejoin the room automatically.

**Step 2:** Show a connection status indicator in the Layout header when in online mode:
- Green dot: connected (last poll succeeded)
- Red dot: disconnected (last 3 polls failed)

**Step 3:** If a `PATCH /api/rooms/[code]` fails, show a toast error and retry once before surfacing the error to the user.

**Step 4:** Room-not-found error: if polling returns 404, show a "Room ended" screen with a "Start New Game" button.

**Step 5:** Type-check and commit:
```bash
bun run build
git add src/
git commit -m "feat(online): reconnect flow and connection error handling"
```

---

## Task OM-8: Browser verification

**Step 1:** Open two browser windows (or two devices on the same network if testing locally with `--hostname 0.0.0.0`):

```bash
bun run dev -- --hostname 0.0.0.0
```

**Step 2:** Window A — select "Online" → "Create Room" → note the 5-character room code.

**Step 3:** Window B — select "Online" → "Join Room" → enter code and a player name → join.

**Step 4:** Window A — verify Player B appears in the lobby. Click "Start Game."

**Step 5:** Both windows — verify they both advance to ERA_INTRO simultaneously.

**Step 6:** On DILEMMA_VOTE: verify only the current voter's window shows the vote UI; the other shows "Waiting."

**Step 7:** Cast a vote — verify both windows advance to PASS_SCREEN / next voter.

**Step 8:** Verify couch mode still works identically (select "Couch Co-op" instead of "Online").

**Step 9:** Verify solo mode works (select "Solo" — skips party select, deductions, all single-player).

**Final commit if corrections needed:**
```bash
git add src/
git commit -m "fix(online): browser verification corrections"
```

---

## Production readiness notes (out of scope for initial implementation)

The in-memory room store (`app/api/rooms/store.ts`) resets on server restart and does not work across multiple server instances. Before deploying to production:

1. Replace `Map<string, Room>` with Redis or Upstash (1 line change — swap store adapter)
2. Replace polling with WebSocket or Server-Sent Events for lower latency
3. Add rate limiting to room creation (currently unbounded)
4. Add room password option for private games
5. Consider Partykit or Liveblocks as a managed real-time backend to skip the WebSocket layer entirely
