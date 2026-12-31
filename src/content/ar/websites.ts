import type { WebsiteKind } from '../en/websites';
import { websiteKinds as english } from '../en/websites';

/** One line per example, in the same order. An empty one is left out here, such as a beer bar. */
const texts: Record<string, { best: string; text: string; what: (string | null)[] }> = {
  wordpress: {
    best: 'الأنسب إذا تنشر كثير.',
    text: 'صفحات ومدونة وفعاليات يعدّلها فريقك بنفسه. ما تحتاج تكلم أحد عشان تغيّر صورة.',
    what: ['تذاكر متحف', 'غرف منتجع', 'مكتبة', 'ألواح تزلج', 'فن وفعاليات'],
  },
  shopify: {
    best: 'الأنسب إذا تبيع منتجات.',
    text: 'المخزون والسلة والشحن والدفع كلها جاهزة. تفتح متجرك بدري وتكبّره على راحتك.',
    what: ['أسماك معلبة', 'مفارش كتان', 'أثاث', 'بهارات', 'ملابس جري'],
  },
  'full-stack': {
    best: 'الأنسب إذا ما ضبط معك شي جاهز.',
    text: 'تسعير وحجوزات وتفصيل منتجات وحسابات عملاء، مبنية على طريقة شغلك.',
    what: ['تأجير كرفانات', 'مكالمات مع بيطري', 'فصّل كنبتك بنفسك', 'تنظيف منازل', 'تخييم فاخر'],
  },
  saas: {
    best: 'الأنسب إذا البرنامج هو مشروعك.',
    text: 'تسجيل وباقات ودفع ولوحة تحكم، عشان الناس يستخدمون اللي سوّيته ويدفعون له كل شهر.',
    what: ['للعيادات', 'للصالونات', 'لمقاولي المنازل', 'لورش السيارات', 'للعناية بالحيوانات'],
  },
  headless: {
    best: 'الأنسب إذا تبي السرعة في كل مكان.',
    text: 'تكتب الشي مرة وحدة، ويطلع بسرعة في موقعك وتطبيقك وأي مكان ثاني تحتاجه.',
    what: ['مطابخ خشب', 'مكتب معماري', null, 'ملابس أطفال للإيجار', 'بيوت نانتوكيت'],
  },
};

/** The names and links are the same in every language. */
export const websiteKinds: WebsiteKind[] = english.map((kind) => {
  const { best, text, what } = texts[kind.slug]!;
  return { ...kind, best, text, examples: kind.examples.flatMap((site, index) => (what[index] ? [{ ...site, what: what[index] }] : [])) };
});
