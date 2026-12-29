<script lang="ts">
	import { page } from '$app/state';
	import { person, text } from '#lib/content/index.js';
	import { langOf } from '#lib/lang.js';

	let subject = $state('');
	let message = $state('');
	let status = $state<keyof typeof ui.status>();
	const ui = $derived(text(langOf(page.params)).ui);

	// The message opens in the visitor's own email app or Gmail. This site doesn't send or store it.
	function send(event: SubmitEvent) {
		event.preventDefault();
		if ((event.submitter as HTMLButtonElement | null)?.value === 'gmail') {
			const query = new URLSearchParams({ view: 'cm', fs: '1', to: person.email, su: subject.trim(), body: message.trim() });
			window.open(`https://mail.google.com/mail/?${query}`, '_blank', 'noopener');
			status = 'gmail';
		} else {
			const encode = (text: string) => encodeURIComponent(text.replace(/\n/g, '\r\n'));
			location.href = `mailto:${person.email}?subject=${encode(subject.trim())}&body=${encode(message.trim())}`;
			status = 'app';
		}
	}

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(person.email);
			status = 'copied';
		} catch {
			status = 'blocked';
		}
	}
</script>

<form onsubmit={send}>
	<label class="field" for="contact-subject">{ui.subject}</label>
	<input id="contact-subject" type="text" required pattern=".*\S.*" title={ui.subject} bind:value={subject} />

	<label class="field" for="contact-message">{ui.message}</label>
	<textarea id="contact-message" rows="7" required bind:value={message}></textarea>

	<div class="actions">
		<button class="btn" value="app">{ui.emailApp}</button>
		<button class="btn quiet" value="gmail">{ui.gmail}</button>
		<button class="copy" type="button" onclick={copyEmail}>{ui.copyEmail}</button>
	</div>
	<p class="status" role="status">{status ? ui.status[status] : ''}{status === 'blocked' ? person.email : ''}</p>
</form>

<style>
	.field { display: block; padding: 0; margin-bottom: 8px; color: var(--mist); font-weight: 500; }
	input + .field { margin-top: 22px; }
	input[type='text'], textarea { display: block; width: 100%; padding: 12px 16px; border: 1px solid oklch(0.77 0.03 215 / 0.45); border-radius: 10px; background: var(--deep); color: var(--text); font: inherit; }
	textarea { resize: vertical; min-height: 150px; }
	input[type='text']:hover, textarea:hover { border-color: var(--soft); }
	.actions { margin-top: 24px; }
	.copy { min-height: 48px; padding: 0 8px; border: 0; background: none; color: var(--mist); font: inherit; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; cursor: pointer; }
	.copy:hover { color: var(--text); }
</style>
