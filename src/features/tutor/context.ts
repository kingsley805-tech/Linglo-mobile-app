import { getCourse, languageById, unspaced } from '@/data';
import type { LearnerContext } from '@/services/ai';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';

/** What the tutor is told about the learner. No name, email or other identifying data. */
export function learnerContext(): LearnerContext {
  const { targetLang, nativeLang, level } = useSettings.getState();
  const { lessons, mistakes } = useProgress.getState();
  const current = getCourse(targetLang).units.filter((u) => u.level === level).flatMap((u) => u.lessons.map((l) => ({ u, l }))).find(({ l }) => !lessons[l.id]);
  return {
    targetLang: languageById(targetLang).name, nativeLang, level,
    currentLesson: current && `${current.u.title}: ${current.l.title}`,
    recentMistakes: mistakes.filter((m) => (m.lang ?? 'ja') === targetLang).slice(0, 8).map((m) => ('target' in m && m.target) || ('audio' in m && m.audio) || ('answer' in m && Array.isArray(m.answer) && m.answer.join(unspaced(targetLang) ? '' : ' ')) || '').filter(Boolean),
  };
}

export interface Scenario { id: string; icon: string; title: string; goal: string; opener: Record<string, string> }
/** Each opener is also the translation shown to people who read explanations in that language. */
export const scenarios: Scenario[] = [
  { id: 'cafe', icon: '☕', title: 'At the café', goal: 'Order a drink and say thank you', opener: {
    en: 'Welcome! What would you like?', ja: 'いらっしゃいませ。ご注文は？', es: '¡Bienvenido! ¿Qué desea?', fr: 'Bonjour ! Que désirez-vous ?', de: 'Willkommen! Was möchten Sie?', it: 'Benvenuto! Cosa desidera?', pt: 'Bem-vindo! O que você deseja?', ko: '어서 오세요. 무엇을 드릴까요?', zh: '欢迎光临！您想喝什么？', ar: 'أهلاً وسهلاً! ماذا تريد؟' } },
  { id: 'airport', icon: '✈️', title: 'At the airport', goal: 'Answer the officer\'s questions', opener: {
    en: 'Hello. Your passport, please.', ja: 'こんにちは。パスポートをお願いします。', es: 'Hola. Su pasaporte, por favor.', fr: 'Bonjour. Votre passeport, s\'il vous plaît.', de: 'Guten Tag. Ihren Pass, bitte.', it: 'Buongiorno. Il passaporto, per favore.', pt: 'Olá. Seu passaporte, por favor.', ko: '안녕하세요. 여권을 보여 주세요.', zh: '您好。请出示您的护照。', ar: 'مرحباً. جواز سفرك من فضلك.' } },
  { id: 'intro', icon: '👋', title: 'Meeting someone new', goal: 'Introduce yourself', opener: {
    en: 'Nice to meet you. I\'m Leo. What\'s your name?', ja: 'はじめまして。レオです。お名前は何ですか？', es: 'Mucho gusto. Soy Leo. ¿Cómo te llamas?', fr: 'Enchanté. Je suis Leo. Comment t\'appelles-tu ?', de: 'Freut mich. Ich bin Leo. Wie heißt du?', it: 'Piacere. Sono Leo. Come ti chiami?', pt: 'Prazer. Eu sou o Leo. Qual é o seu nome?', ko: '반가워요. 저는 레오예요. 이름이 뭐예요?', zh: '很高兴认识你。我叫里奥。你叫什么名字？', ar: 'تشرفت بلقائك. أنا ليو. ما اسمك؟' } },
];
/** First line of a scene in the language being learned, with its translation. */
export const openerOf = (s: Scenario, lang: string, native: string) => ({ text: s.opener[lang], translation: s.opener[native] ?? s.opener.en });
