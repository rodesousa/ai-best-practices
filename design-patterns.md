# Design patterns — inventory

Catalogue of known solutions, by problem. The agent picks from it; I know what it will do.

## Structure of a solution

Solutions are ordered best to worst within each problem and follow this format:

```
N. Name — one-sentence principle.
   + advantages (separated by ;)
   − drawbacks (separated by ;)
```

## 1. Rate limiting (N requests per window, per caller)

Most recommended first (limit accuracy + cost).

1. Sliding window counter — 2 weighted counters (current window + previous window).
   + O(1) memory ; accuracy close to the sliding log ; tiny state (2 counters), easy to share.
   − approximates: may overestimate and refuse slightly early ; granularity tied to the window.

2. Sliding window log — list of accepted timestamps within the window.
   + strict N limit in any window ; exact Retry-After ; no false positives.
   − O(N) memory per caller ; O(N) work per call if the list is walked ; expensive for large limits or many callers.

3. Token bucket — bucket of N tokens refilled at a constant rate.
   + O(1) ; tolerates controlled bursts ; standard for public APIs (nginx, AWS, Stripe).
   − not strict per window: up to ~2N in the minute after a burst ; two parameters to tune (capacity, rate).

4. Leaky bucket — queue drained at a constant rate.
   + smooths outgoing traffic ; protects a fragile backend.
   − rejects or makes callers wait (latency) ; unsuitable when the caller needs an immediate answer.

5. Fixed window — counter per clock-aligned window.
   + trivial, O(1), nothing to tune ; easy to explain.
   − up to 2N across a window boundary ; peaks not smoothed.

Decide alongside: identity (API key vs account, IP if anonymous), scope (which routes),
storage (in-process memory vs Redis vs LB/gateway), response (429 + Retry-After in seconds),
what counts toward the budget (refusals/errors not counted), purging (see 2).

## 2. Purging / expiring an in-memory structure (dict, queue, cache)

Best to worst (complete purge without depending on traffic, no leak, minimal cost).

1. Store TTL — Redis EXPIRE/SETEX, memcached.
   + automatic ; shared across processes ; survives application restarts.
   − external dependency ; network round trip per operation ; TTL per key, not per queue item.

2. Timer / scheduler — send_after (Elixir), threading.Timer, sched, asyncio.call_later, APScheduler, cron.
   + purges even without traffic ; at the chosen time ; natural in a long-lived process (GenServer).
   − lost on restart ; locking/concurrency if the state is shared ; hard to test with a simulated clock.

3. Sweep every X calls — scan the dict every X calls.
   + no infrastructure or scheduler ; deterministic, testable with the injected clock ; amortised O(1) cost.
   − depends on traffic (nothing triggers when idle) ; O(keys) cost per sweep.

4. Generation rotation — two structures swapped every period, the old one dropped as a whole.
   + zero scanning, O(1) per period ; very simple.
   − coarse granularity (fixed window) ; 2× memory ; no per-entry TTL.

5. Min-heap (heapq) — (expire_at, key), pop what is due.
   + exact, ordered expiry ; only touches what is due.
   − more code ; O(log n) per insert ; stale heap entries to skip (lazy deletion).

6. Lazy (on access) — the entry cleans itself when read again.
   + free on the hot path ; zero infra ; simple.
   − does not cover keys never read again ; the dict can grow unbounded.

7. Explicit delete at end of life — try/finally, finished job, closed connection.
   + no purging mechanism to maintain ; simple ; reliable when the lifecycle is controlled.
   − does not cover crashes/abandons ; not applicable to data with no end of life.

8. Bounded capacity LRU/FIFO — OrderedDict, lru_cache, TTLCache.
   + memory bounded no matter what ; O(1) ; good safety net.
   − evicts by usage (LRU) or insertion order (FIFO), not by expiry ; may drop a still-useful entry (false positives on a rate limiter).

9. Compaction / rebuild — periodic rewrite of a log or file.
   + keeps only the live part ; suited to append-only disk storage.
   − costly periodic I/O ; complex atomic rewrite ; not for memory.

Pitfalls: same injected clock everywhere ; lock if multi-threaded ; never purge the entry being processed ; timer lost on restart.
