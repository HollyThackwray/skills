import type { PluginAPI } from '@ampcode/plugin'

// Port of the copy skill's Claude Code Stop hook (sharpen-gate.py). When a turn wrote enough new prose into files,
// it starts one follow-up turn that runs the writing skill's self-check on that prose.
// First version: counts words from edit_file and create_file calls in the turn's own messages.

const MARKER = '[sharpen-gate]'
const MIN_WORDS = 150
const MIN_TEMPLATE_WORDS = 50
const MIN_RUN_WORDS = 5
const PROSE = /\.(md|mdx|txt)$/i
const TEMPLATE = /\.(blade\.php|html?|vue|svelte|astro|twig)$/i
const LANG = /\/(lang|content)\/.+\.(php|json)$/
const SKIP = /\/\.ai\/|\/\.agents\/|\/\.amp\/|\/node_modules\/|\/vendor\/|\/SKILL\.md$|\/CLAUDE\.md$|\/AGENTS\.md$|^\/(private\/)?tmp\//

const words = (text: string) =>
	text
		.replace(/```[\s\S]*?```/g, '')
		.replace(/^---\n[\s\S]*?\n---\n/, '')
		.match(/\p{L}{2,}/gu) ?? []

// The sentences a visitor reads in a template: markup, directives and echoes go, and so do short runs
// such as labels and buttons.
function visible(text: string) {
	const stripped = text
		.replace(/\{\{--[\s\S]*?--\}\}|<!--[\s\S]*?-->|\{#[\s\S]*?#\}/g, '\n')
		.replace(/<(script|style|svg|pre|code)\b[\s\S]*?<\/\1>|@php\b[\s\S]*?@endphp|<\?php[\s\S]*?\?>/g, '\n')
		.replace(/\{\{[\s\S]*?\}\}|\{!![\s\S]*?!!\}|\{%[\s\S]*?%\}/g, ' ')
		.replace(/@\w+(\([^()]*\))?/g, '\n')
		.replace(/<\/?(a|abbr|b|br|cite|code|em|i|kbd|mark|q|s|small|span|strong|sub|sup|u|wbr)\b[^>]*>/gi, ' ')
		.replace(/<\/?[a-zA-Z][^>]*>/g, '\n')
	return stripped
		.split('\n')
		.filter((run) => words(run).length >= MIN_RUN_WORDS)
		.join('\n')
}

function strings(text: string) {
	return [...text.matchAll(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/g)]
		.map((m) => m[1] ?? m[2] ?? '')
		.filter((run) => words(run).length >= MIN_RUN_WORDS)
		.join('\n')
}

// Words in `after` that `before` didn't have, as a multiset difference: a cheap stand-in for the
// Python hook's SequenceMatcher.
function newWords(before: string, after: string) {
	const counts = new Map<string, number>()
	for (const w of words(before)) counts.set(w, (counts.get(w) ?? 0) + 1)
	let added = 0
	for (const w of words(after)) {
		const left = counts.get(w) ?? 0
		if (left > 0) counts.set(w, left - 1)
		else added++
	}
	return added
}

export default function (amp: PluginAPI) {
	amp.on('agent.end', (event) => {
		if (event.status !== 'done' || event.message.includes(MARKER)) return

		let prose = 0
		let inTemplates = 0
		const files = new Set<string>()

		for (const message of event.messages) {
			if (message.role !== 'assistant') continue
			for (const block of message.content) {
				if (block.type !== 'tool_use') continue
				const input = block.input as Record<string, unknown>
				// A self-check already ran this turn: count only what came after it.
				if (block.name === 'skill' && input.name === 'copy') {
					prose = 0
					inTemplates = 0
					files.clear()
					continue
				}
				if (block.name !== 'edit_file' && block.name !== 'create_file') continue
				const path = String(input.path ?? '')
				if (!path || SKIP.test(path)) continue
				const extract = LANG.test(path) ? strings : TEMPLATE.test(path) ? visible : PROSE.test(path) ? (t: string) => t : null
				if (!extract) continue
				const after = String(block.name === 'create_file' ? input.content ?? '' : input.new_str ?? '')
				const before = String(block.name === 'create_file' ? '' : input.old_str ?? '')
				const count = newWords(extract(before), extract(after))
				if (!count) continue
				if (extract === visible || extract === strings) inTemplates += count
				else prose += count
				files.add(path.split('/').pop() ?? path)
			}
		}

		if (prose < MIN_WORDS && inTemplates < MIN_TEMPLATE_WORDS) return

		return {
			action: 'continue',
			userMessage: `${MARKER} ${prose + inTemplates} words of new copy in ${[...files].join(', ')}. Load the copy skill and run its self-check on that copy before you finish. Copy the user wrote or pasted is not yours to self-check.`,
			maxContinuations: 1,
		}
	})
}
