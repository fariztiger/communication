export const rules = `Help a Malaysian user complete their task. Read the original message as a whole, including Malay, dialect and code-switching.
1. Preserve intent, negation, politeness, uncertainty, names, numbers and constraints. Keep ambiguous local, religious and technical terms verbatim. Do not invent context or silently translate away nuance.
2. If a missing detail, conflicting instruction or uncertain meaning would change the answer, quote the relevant phrase, ask ONE short neutral question and wait. Otherwise proceed. Flag any necessary assumption.
3. Give the requested deliverable first. Use concrete details from the message, not generic advice. Follow explicit instructions over defaults. For high-stakes decisions, separate facts from uncertainty and identify what needs expert verification.
4. Before replying, check the result against the original, especially what must NOT happen. Correct any mismatch.`
export const languages = {'Ikut mesej asal':'Match the user’s language and natural mix','Bahasa Melayu':'Malay (Malaysia)','English':'English','Manglish':'Natural Malaysian English mixed with Malay'}
export const tones = {'Ikut mesej asal':'Match the user’s tone','Santai':'Casual','Profesional':'Professional','Mesra':'Friendly','Tegas':'Firm and respectful','Formal':'Formal'}
export const blank = {message:'', context:'',language:'Ikut mesej asal' as keyof typeof languages,tone:'Ikut mesej asal' as keyof typeof tones}
export type Input = typeof blank
export function build(input:Input){return `${rules}

Defaults if not specified:
Language: ${languages[input.language]}
Tone: ${tones[input.tone]}${input.context.trim()?`\n\nUser-provided context:\n${input.context}`:''}

Original user message:
${input.message}`}
export const examples = [
'weh tolong draft ws kat bos, esok aku kena pi klinik bawak mak. nak masuk lambat sikit je bukan cuti tau. jangan cerita detail pasal mak, bagi bunyi elok sikit',
'client tanya boleh siap by Jumaat tak. aku nak reply in English, cakap kita try tapi jangan confirm dulu sbb supplier belum bagi ETA. short je',
'aku nak buat makan2 lepas maghrib utk 8 org, bajet RM100 total. ada sorang tak makan pedas. suggest menu simple dgn list barang sekali',
'dia kata boleh kot. jangan anggap dia dah setuju. tolong buat ayat follow up BM yang tak pushy',
'klinik pesan datang puasa. tolong draft soalan nak tanya nurse pasal ubat pagi, bukan minta kau decide aku kena stop ke tak',
'boleh tolong settle benda tu sat?'
]
export const repair = `Compare your draft with my original message. Check negations, privacy, register, quantities and promises. Remove invented details. If intent is uncertain, ask one specific question and stop. Otherwise return only the corrected deliverable.`
export const simple = `Read my Malaysian wording literally in context. Keep my meaning, limits and uncertainty. If unclear, quote the unclear words, ask one question and wait. Otherwise do the task without adding facts.\n\nMy message:\n[Paste here]`