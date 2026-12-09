<script lang="ts">
  // Investor access form island — client-hydrated via client:load.
  // Same conventions as ContactForm: explicit Turnstile render, client-side
  // validation, POST JSON. The endpoint /api/investors/access-request is the
  // W2 deliverable — this island is the final UI contract it must satisfy.
  // Server error contract: { "error": "non_business_email" } maps to the
  // localized biz-email rejection; anything else is generic.

  interface Props {
    sitekey: string;
    lang: string;
    labels: {
      emailLabel: string;
      emailPlaceholder: string;
      emailHint: string;
      nameLabel: string;
      namePlaceholder: string;
      submit: string;
      statusSending: string;
      statusSuccess: string;
      statusErrorBizEmail: string;
      statusErrorGeneric: string;
      statusErrorConfig: string;
    };
  }

  let { sitekey, lang, labels }: Props = $props();

  let email = $state('');
  let name = $state('');
  let turnstileToken = $state<string | null>(null);
  let turnstileWidgetId: string | null = null;

  type SubmissionPayload = { email: string; name?: string };
  let pendingSubmission: SubmissionPayload | null = null;

  let status = $state<'idle' | 'sending' | 'success' | 'error'>('idle');
  let errorMsg = $state('');

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Client-side hint only — the authoritative biz-email gate is server-side
  // (L2, curated datasets). Small obvious subset for instant UX feedback.
  const obviousFreeProviders = ['gmail.com', 'googlemail.com', 'outlook.com', 'hotmail.com', 'yahoo.com', 'icloud.com', 'proton.me', 'protonmail.com', 'aol.com', 'libero.it', 'virgilio.it', 'gmx.com', 'gmx.net', 'web.de', 't-online.de', 'free.fr', 'orange.fr', 'sapo.pt', 'hotmail.it', 'hotmail.es', 'hotmail.fr', 'hotmail.de'];

  function isObviouslyFree(addr: string): boolean {
    const domain = addr.split('@')[1]?.toLowerCase() ?? '';
    return obviousFreeProviders.includes(domain);
  }

  function resetTurnstile() {
    turnstileToken = null;
    if (turnstileWidgetId && (window as any).turnstile) {
      (window as any).turnstile.reset(turnstileWidgetId);
    }
  }

  function failPendingTurnstile() {
    turnstileToken = null;
    if (!pendingSubmission) return;
    pendingSubmission = null;
    errorMsg = labels.statusErrorGeneric;
    status = 'error';
  }

  function renderTurnstile() {
    if (!sitekey) return; // dev without PUBLIC_TURNSTILE_SITEKEY — never render with an empty key
    const w = (window as any).turnstile;
    if (!w) return;
    const container = document.getElementById('cf-turnstile-investors');
    if (!container || turnstileWidgetId) return;
    turnstileWidgetId = w.render(container, {
      sitekey,
      callback: (token: string) => {
        turnstileToken = token;
        const payload = pendingSubmission;
        pendingSubmission = null;
        if (payload) void submitAccessRequest(payload);
      },
      'expired-callback': () => { failPendingTurnstile(); },
      'error-callback': () => {
        failPendingTurnstile();
        return true;
      },
      'timeout-callback': () => { failPendingTurnstile(); },
      appearance: 'interaction-only',
      execution: 'execute',
      theme: 'dark',
    });
  }

  $effect(() => {
    let cancelled = false;
    const existing = document.querySelector('script[data-cf-turnstile]');

    function tryRender() {
      if (cancelled) return;
      if ((window as any).turnstile) {
        renderTurnstile();
      } else {
        setTimeout(tryRender, 150);
      }
    }

    if (existing || (window as any).turnstile) {
      tryRender();
    } else {
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.defer = true;
      s.setAttribute('data-cf-turnstile', '');
      s.onload = () => tryRender();
      document.head.appendChild(s);
    }

    return () => { cancelled = true; };
  });

  async function submitAccessRequest(payload: SubmissionPayload) {
    status = 'sending';
    const token = turnstileToken;
    if (!token) {
      errorMsg = labels.statusErrorGeneric;
      status = 'error';
      return;
    }

    try {
      const res = await fetch('/api/investors/access-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: payload.email,
          name: payload.name,
          lang,
          turnstileToken: token,
        }),
      });
      if (res.ok) {
        status = 'success';
      } else {
        const data = await res.json().catch(() => ({}));
        errorMsg = data?.error === 'non_business_email' ? labels.statusErrorBizEmail : labels.statusErrorGeneric;
        status = 'error';
      }
    } catch {
      errorMsg = labels.statusErrorGeneric;
      status = 'error';
    }
    if (status !== 'success') resetTurnstile();
  }

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    status = 'idle';
    errorMsg = '';

    const addr = email.trim();
    if (!emailRe.test(addr) || isObviouslyFree(addr)) {
      errorMsg = labels.statusErrorBizEmail;
      status = 'error';
      return;
    }

    const payload: SubmissionPayload = { email: addr, name: name.trim() || undefined };
    if (!turnstileToken) {
      const w = (window as any).turnstile;
      if (!sitekey) {
        errorMsg = labels.statusErrorConfig;
        status = 'error';
        return;
      }
      if (!turnstileWidgetId || !w) {
        errorMsg = labels.statusErrorGeneric;
        status = 'error';
        return;
      }
      pendingSubmission = payload;
      status = 'sending';
      try {
        w.execute('#cf-turnstile-investors');
      } catch {
        pendingSubmission = null;
        errorMsg = labels.statusErrorGeneric;
        status = 'error';
      }
      return;
    }

    await submitAccessRequest(payload);
  }
</script>

<form class="investor-access mt-8 space-y-5" onsubmit={handleSubmit} data-testid="investor-access-form" novalidate>
  <div>
    <label for="investor-email" class="mb-1.5 block text-sm font-medium text-slate-300">{labels.emailLabel}</label>
    <input
      id="investor-email"
      type="email"
      bind:value={email}
      placeholder={labels.emailPlaceholder}
      required
      class="w-full rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-2.5 text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
    />
    <p class="mt-1.5 text-xs text-slate-500">{labels.emailHint}</p>
  </div>

  <div>
    <label for="investor-name" class="mb-1.5 block text-sm font-medium text-slate-300">{labels.nameLabel}</label>
    <input
      id="investor-name"
      type="text"
      bind:value={name}
      placeholder={labels.namePlaceholder}
      class="w-full rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-2.5 text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
    />
  </div>

  <div class="flex justify-center">
    <div id="cf-turnstile-investors"></div>
  </div>

  {#if status === 'success'}
    <div class="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300" role="status">
      {labels.statusSuccess}
    </div>
  {:else}
    {#if status === 'error'}
      <div class="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300" role="alert">
        {errorMsg}
      </div>
    {/if}
    <button
      type="submit"
      disabled={status === 'sending'}
      class="w-full rounded-lg bg-gradient-to-r from-sky-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:from-sky-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {status === 'sending' ? labels.statusSending : labels.submit}
    </button>
  {/if}
</form>
