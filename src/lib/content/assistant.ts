export const assistantPageCopy = {
	seoTitle: 'Ask My Assistant - M. Kaspul Anwar',
	seoDescription:
		"Ask Anwar's assistant about projects, writing, publications, and technical background.",
	title: 'Ask My Assistant',
	subtitle: 'Ask about my projects, background, writing, publications, and technical interests.',
	panelTitle: "Anwar's Assistant",
	panelStatus: 'Online',
	initialMessage:
		"Hi, I'm Anwar's assistant. Ask me about projects, skills, writing, publications, or background.",
	thinkingMessage: 'Thinking...',
	inputPlaceholder: 'Ask about projects, skills, writing, or publications...',
	sendLabel: 'Send',
	sendingLabel: 'Sending...',
	footerNote: "This assistant answers based on Anwar's website context and profile.",
	maxInputLengthMessagePrefix: 'Please keep your message under'
} as const;

export const assistantSearchKeywords = [
	assistantPageCopy.title,
	assistantPageCopy.subtitle,
	assistantPageCopy.panelTitle,
	assistantPageCopy.panelStatus,
	assistantPageCopy.initialMessage,
	assistantPageCopy.inputPlaceholder,
	assistantPageCopy.footerNote,
	'assistant',
	'chat',
	'ai assistant',
	'message'
] as const;
