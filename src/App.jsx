import React, { useState, useEffect } from 'react';
import {
  Calendar,
  ClipboardList,
  FileText,
  Briefcase,
  GraduationCap,
  ShieldAlert,
  Copy,
  Check,
  ChevronLeft,
  Sparkles,
  AlertTriangle,
  BookOpen,
  Users,
  ScrollText,
  Mail,
  Search,
  Lightbulb,
  Target,
  PenLine,
  Quote,
} from 'lucide-react';

export default function BoardSecretaryGuide() {
  const [activeSection, setActiveSection] = useState('intro');
  const [copiedId, setCopiedId] = useState(null);
  const [expandedCard, setExpandedCard] = useState(null);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400;500;600;700&family=Readex+Pro:wght@200;300;400;500;600;700&family=Amiri:ital,wght@0,400;0,700;1,400&display=swap';
    document.head.appendChild(link);
  }, []);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const sections = [
    { id: 'intro', label: 'المقدمة', icon: Sparkles },
    { id: 'before', label: 'قبل الاجتماع', icon: Calendar },
    { id: 'during', label: 'أثناء الاجتماع', icon: ClipboardList },
    { id: 'after', label: 'بعد الاجتماع', icon: FileText },
    { id: 'daily', label: 'مهام الدوام', icon: Briefcase },
    { id: 'growth', label: 'التطوير الذاتي', icon: GraduationCap },
    { id: 'confidential', label: 'السرية والحوكمة', icon: ShieldAlert },
  ];

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f7f2e9]"
      style={{ fontFamily: '"Readex Pro", system-ui, sans-serif' }}
    >
      {/* Decorative background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#1a3d2e] opacity-[0.03] blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-[#b8924a] opacity-[0.04] blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-12 md:py-16">
        {/* Hero Header */}
        <header className="mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-gradient-to-l from-[#b8924a] to-transparent" />
            <span
              className="text-[11px] tracking-[0.4em] text-[#b8924a] uppercase"
              style={{ fontFamily: '"Reem Kufi", sans-serif' }}
            >
              دليل خاص لـ محمد الخليوي
            </span>
            <div className="h-px w-12 bg-[#b8924a]" />
          </div>

          <h1
            className="text-4xl md:text-6xl text-[#1a3d2e] leading-[1.15] mb-6"
            style={{ fontFamily: '"Reem Kufi", sans-serif', fontWeight: 600 }}
          >
            أمين السر <span className="text-[#b8924a]">المُمَكَّن</span>
            <br />
            بـ كلود
          </h1>

          <p className="text-lg md:text-xl text-[#3a3a3a] max-w-3xl leading-loose font-light">
            إطار تطبيقي متكامل لاستثمار كلود في إدارة مجالس الإدارات،
            وصياغة المحاضر والقرارات، وتطوير الذات — مصمَّم خصيصاً لطبيعة العمل في
            القطاع الثالث بالمملكة العربية السعودية.
          </p>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#5a5a5a]">
            <Stat label="مرحلة عمل" value="٣" />
            <Stat label="قالب جاهز" value="٢٠+" />
            <Stat label="مسار تطوير" value="٤" />
            <Stat label="منهجية سرية" value="✓" />
          </div>
        </header>

        {/* Navigation */}
        <nav className="mb-12 sticky top-4 z-20">
          <div className="bg-white/80 backdrop-blur-xl border border-[#e8dfc9] rounded-2xl p-2 shadow-sm">
            <div className="flex gap-1 overflow-x-auto scrollbar-thin">
              {sections.map((s) => {
                const Icon = s.icon;
                const active = activeSection === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveSection(s.id)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl whitespace-nowrap transition-all text-sm ${
                      active
                        ? 'bg-[#1a3d2e] text-[#f7f2e9]'
                        : 'text-[#3a3a3a] hover:bg-[#f7f2e9]'
                    }`}
                    style={{ fontFamily: '"Reem Kufi", sans-serif', fontWeight: 500 }}
                  >
                    <Icon size={16} />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Content sections */}
        <main className="space-y-6">
          {activeSection === 'intro' && <IntroSection />}
          {activeSection === 'before' && (
            <PromptSection
              title="قبل الاجتماع"
              subtitle="مرحلة الإعداد والتجهيز — حيث يصنع نجاح الاجتماع"
              kicker="المرحلة الأولى"
              cards={beforeMeetingCards}
              copiedId={copiedId}
              onCopy={copyToClipboard}
              expandedCard={expandedCard}
              setExpandedCard={setExpandedCard}
            />
          )}
          {activeSection === 'during' && (
            <PromptSection
              title="أثناء الاجتماع"
              subtitle="استخدامات لحظية ودقيقة — بدون تشتيت"
              kicker="المرحلة الثانية"
              cards={duringMeetingCards}
              copiedId={copiedId}
              onCopy={copyToClipboard}
              expandedCard={expandedCard}
              setExpandedCard={setExpandedCard}
            />
          )}
          {activeSection === 'after' && (
            <PromptSection
              title="بعد الاجتماع"
              subtitle="تحويل المناقشات إلى وثائق رسمية وقرارات قابلة للتنفيذ"
              kicker="المرحلة الثالثة"
              cards={afterMeetingCards}
              copiedId={copiedId}
              onCopy={copyToClipboard}
              expandedCard={expandedCard}
              setExpandedCard={setExpandedCard}
            />
          )}
          {activeSection === 'daily' && (
            <PromptSection
              title="مهام الدوام اليومية"
              subtitle="من الصياغة الإدارية إلى مراجعة اللوائح والتعاميم"
              kicker="العمل اليومي"
              cards={dailyTasksCards}
              copiedId={copiedId}
              onCopy={copyToClipboard}
              expandedCard={expandedCard}
              setExpandedCard={setExpandedCard}
            />
          )}
          {activeSection === 'growth' && (
            <GrowthSection
              copiedId={copiedId}
              onCopy={copyToClipboard}
              expandedCard={expandedCard}
              setExpandedCard={setExpandedCard}
            />
          )}
          {activeSection === 'confidential' && <ConfidentialitySection />}
        </main>

        {/* Footer */}
        <footer className="mt-24 pt-10 border-t border-[#e8dfc9]">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <p className="text-sm text-[#7a7a7a]">
              مُعدّ خصيصاً لـ <span className="text-[#1a3d2e] font-medium">محمد الخليوي</span> — أمين سر مجالس إدارات في القطاع الثالث، الرياض
            </p>
            <p
              className="text-xs text-[#b8924a] tracking-widest"
              style={{ fontFamily: '"Reem Kufi", sans-serif' }}
            >
              ✦ من يوسف ✦
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="flex items-baseline gap-2">
      <span
        className="text-2xl text-[#1a3d2e]"
        style={{ fontFamily: '"Reem Kufi", sans-serif', fontWeight: 600 }}
      >
        {value}
      </span>
      <span className="text-xs uppercase tracking-wider text-[#7a7a7a]">
        {label}
      </span>
    </div>
  );
}

function IntroSection() {
  return (
    <div className="space-y-8">
      <Card>
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#1a3d2e] flex items-center justify-center flex-shrink-0">
            <Quote size={20} className="text-[#b8924a]" />
          </div>
          <div>
            <h2 className="text-2xl text-[#1a3d2e] mb-3" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
              لماذا كلود تحديداً لمنصب أمين السر؟
            </h2>
            <p className="text-[#3a3a3a] leading-loose">
              منصب أمين سر مجلس الإدارة من أكثر المناصب التي تتطلب: صياغة دقيقة،
              ذاكرة مؤسسية، وعي بلوائح الحوكمة، وقدرة على تكثيف الكثير في القليل.
              كلود لا يحل محل خبرتك أو حكمك المهني، لكنه يضاعف إنتاجيتك في كل
              نقطة قد تستهلك ساعتين ويختصرها إلى عشر دقائق.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-8">
          <PrincipleBox
            icon={Target}
            title="الدقة قبل السرعة"
            text="صياغة قرار بسطر واحد قد تحتاج تفكير أعمق من تقرير من ٢٠ صفحة. كلود يساعدك في ضبط الصياغة، لكن الحكم النهائي لك."
          />
          <PrincipleBox
            icon={ShieldAlert}
            title="السرية أولاً"
            text="لا تُلصق وثائق سرية مباشرة. اعمل بالقوالب والهياكل، ثم خصّصها أنت بالمعلومات الحساسة. (تفاصيل في القسم المخصص)"
          />
          <PrincipleBox
            icon={PenLine}
            title="الحوار لا الأمر"
            text="أفضل النتائج تأتي من التحاور مع كلود لا من إعطائه أمراً واحداً. نقّح طلبك، وأعد الصياغة، واسأل أسئلة متابعة."
          />
          <PrincipleBox
            icon={Lightbulb}
            title="السياق ثم الطلب"
            text="قبل أي طلب، أعطِ كلود السياق: من أنت، طبيعة الجهة، نوع الجمهور، الإطار النظامي. كل سياق إضافي = جودة أعلى."
          />
        </div>
      </Card>

      <Card>
        <h3 className="text-xl text-[#1a3d2e] mb-5" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
          القاعدة الذهبية: قانون السياق المضاعف
        </h3>
        <p className="text-[#3a3a3a] leading-loose mb-6">
          الفرق بين نتيجة عادية ونتيجة ممتازة من كلود = كمية ونوعية السياق الذي تعطيه. لا تكتفِ بـ "اكتب لي محضر اجتماع". اكتب:
        </p>
        <div className="bg-[#1a3d2e] text-[#f0e8d4] p-6 rounded-xl text-sm leading-loose">
          <span className="text-[#b8924a] block mb-2 text-xs uppercase tracking-widest">مثال على السياق الجيد</span>
          <p>
            "أنا أمين سر مجلس إدارة في جمعية أهلية مرخصة من المركز الوطني لتنمية القطاع غير الربحي. عقدنا اجتماعنا الفصلي العاشر بحضور ٧ من ٩ أعضاء (النصاب مكتمل). ناقشنا ٤ بنود رئيسية. أحتاج محضر بصياغة رسمية تتوافق مع الفقرة (٧) من اللائحة الأساسية للجمعية، يكون موضوعياً، ويميّز بوضوح بين المناقشات والقرارات. الجمهور: أعضاء المجلس + ملف الحوكمة الذي يُراجَع من المركز سنوياً."
          </p>
        </div>
      </Card>
    </div>
  );
}

function PrincipleBox({ icon: Icon, title, text }) {
  return (
    <div className="bg-[#f0e8d4]/40 border border-[#e8dfc9] rounded-xl p-5">
      <div className="flex items-center gap-3 mb-3">
        <Icon size={18} className="text-[#b8924a]" />
        <h4 className="text-[#1a3d2e]" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
          {title}
        </h4>
      </div>
      <p className="text-sm text-[#3a3a3a] leading-relaxed">{text}</p>
    </div>
  );
}

function Card({ children, className = '' }) {
  return (
    <div className={`bg-white border border-[#e8dfc9] rounded-2xl p-7 md:p-9 shadow-[0_2px_24px_rgba(26,61,46,0.04)] ${className}`}>
      {children}
    </div>
  );
}

function PromptSection({ title, subtitle, kicker, cards, copiedId, onCopy, expandedCard, setExpandedCard }) {
  return (
    <div className="space-y-6">
      <div className="mb-10">
        <span
          className="text-[11px] tracking-[0.4em] text-[#b8924a] uppercase block mb-3"
          style={{ fontFamily: '"Reem Kufi", sans-serif' }}
        >
          {kicker}
        </span>
        <h2
          className="text-3xl md:text-4xl text-[#1a3d2e] mb-3"
          style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}
        >
          {title}
        </h2>
        <p className="text-[#5a5a5a] leading-loose">{subtitle}</p>
      </div>

      <div className="space-y-4">
        {cards.map((card, idx) => (
          <PromptCard
            key={idx}
            card={card}
            index={idx}
            copiedId={copiedId}
            onCopy={onCopy}
            isExpanded={expandedCard === `${title}-${idx}`}
            onToggle={() =>
              setExpandedCard(expandedCard === `${title}-${idx}` ? null : `${title}-${idx}`)
            }
          />
        ))}
      </div>
    </div>
  );
}

function PromptCard({ card, index, copiedId, onCopy, isExpanded, onToggle }) {
  const Icon = card.icon || ScrollText;
  const promptId = `prompt-${card.title}-${index}`;

  return (
    <div className="bg-white border border-[#e8dfc9] rounded-2xl overflow-hidden transition-all">
      <button
        onClick={onToggle}
        className="w-full p-6 md:p-7 text-right hover:bg-[#f7f2e9]/40 transition-colors"
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#f0e8d4] flex items-center justify-center flex-shrink-0">
            <Icon size={18} className="text-[#1a3d2e]" />
          </div>
          <div className="flex-1">
            <div className="flex items-baseline gap-3 mb-2">
              <span
                className="text-xs text-[#b8924a]"
                style={{ fontFamily: '"Reem Kufi"', fontWeight: 500 }}
              >
                {String(index + 1).padStart(2, '٠')}
              </span>
              <h3
                className="text-lg md:text-xl text-[#1a3d2e]"
                style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}
              >
                {card.title}
              </h3>
            </div>
            <p className="text-sm text-[#5a5a5a] leading-relaxed">{card.description}</p>
          </div>
          <ChevronLeft
            size={20}
            className={`text-[#b8924a] flex-shrink-0 mt-2 transition-transform ${
              isExpanded ? '-rotate-90' : ''
            }`}
          />
        </div>
      </button>

      {isExpanded && (
        <div className="px-6 md:px-7 pb-7 pt-2">
          {card.workflow && (
            <div className="mb-6">
              <h4
                className="text-sm text-[#1a3d2e] mb-3 uppercase tracking-wider"
                style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}
              >
                خطوات العمل
              </h4>
              <ol className="space-y-2">
                {card.workflow.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-[#3a3a3a]">
                    <span className="text-[#b8924a] flex-shrink-0">
                      {String(i + 1).padStart(2, '٠')} —
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <h4
                className="text-sm text-[#1a3d2e] uppercase tracking-wider"
                style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}
              >
                قالب الطلب
              </h4>
              <button
                onClick={() => onCopy(card.prompt, promptId)}
                className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg bg-[#1a3d2e] text-[#f0e8d4] hover:bg-[#244e3c] transition-colors"
                style={{ fontFamily: '"Reem Kufi"', fontWeight: 500 }}
              >
                {copiedId === promptId ? (
                  <>
                    <Check size={14} />
                    تم النسخ
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    نسخ
                  </>
                )}
              </button>
            </div>
            <div
              className="bg-[#faf6ec] border border-[#e8dfc9] rounded-xl p-5 text-sm text-[#3a3a3a] leading-loose whitespace-pre-wrap"
              style={{ fontFamily: '"Amiri", "Readex Pro", serif' }}
            >
              {card.prompt}
            </div>
          </div>

          {card.tips && (
            <div className="bg-[#1a3d2e]/5 border-r-4 border-[#b8924a] rounded-l-xl rounded-r p-4">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb size={14} className="text-[#b8924a]" />
                <span
                  className="text-xs text-[#1a3d2e] uppercase tracking-wider"
                  style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}
                >
                  نصائح للحصول على نتيجة ممتازة
                </span>
              </div>
              <ul className="space-y-1.5">
                {card.tips.map((tip, i) => (
                  <li key={i} className="text-sm text-[#3a3a3a] leading-relaxed">
                    ◆ {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function GrowthSection({ copiedId, onCopy, expandedCard, setExpandedCard }) {
  return (
    <div className="space-y-8">
      <div className="mb-10">
        <span
          className="text-[11px] tracking-[0.4em] text-[#b8924a] uppercase block mb-3"
          style={{ fontFamily: '"Reem Kufi", sans-serif' }}
        >
          الاستثمار في الذات
        </span>
        <h2 className="text-3xl md:text-4xl text-[#1a3d2e] mb-3" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
          التطوير الذاتي
        </h2>
        <p className="text-[#5a5a5a] leading-loose">
          أربعة مسارات لاستخدام كلود كمدرب شخصي: القراءة العميقة، تطوير المهارات،
          التأمل المهني، والتحضير للترقية.
        </p>
      </div>

      <Card>
        <h3 className="text-xl text-[#1a3d2e] mb-2" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
          ١. خارطة طريق المعرفة لأمين السر
        </h3>
        <p className="text-sm text-[#5a5a5a] mb-6">
          الموضوعات الجوهرية التي يحتاجها أمين السر في القطاع الثالث السعودي
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          <KnowledgePillar
            title="الحوكمة المؤسسية"
            items={[
              'لائحة حوكمة الجمعيات',
              'مبادئ منظمة OECD للحوكمة',
              'نموذج Carver للحوكمة',
              'الفصل بين السياسة والتنفيذ',
            ]}
          />
          <KnowledgePillar
            title="الإطار النظامي السعودي"
            items={[
              'نظام الجمعيات والمؤسسات الأهلية',
              'لوائح المركز الوطني لتنمية القطاع غير الربحي',
              'متطلبات الإفصاح والشفافية',
              'لوائح مكافحة غسل الأموال',
            ]}
          />
          <KnowledgePillar
            title="مهارات الصياغة"
            items={[
              'صياغة المحاضر والقرارات',
              'الكتابة الإدارية الرسمية',
              'صياغة العقود والمذكرات',
              'الترجمة الإدارية (عربي-إنجليزي)',
            ]}
          />
          <KnowledgePillar
            title="القيادة والذكاء العاطفي"
            items={[
              'إدارة العلاقة مع الرئيس والأعضاء',
              'التعامل مع الخلاف داخل المجلس',
              'مهارات التأثير دون سلطة مباشرة',
              'الذكاء السياسي المؤسسي',
            ]}
          />
        </div>
      </Card>

      <PromptSection
        title="قوالب التطوير الذاتي"
        subtitle=""
        kicker="٥ قوالب للنمو المستدام"
        cards={growthCards}
        copiedId={copiedId}
        onCopy={onCopy}
        expandedCard={expandedCard}
        setExpandedCard={setExpandedCard}
      />

      <Card className="bg-gradient-to-br from-[#1a3d2e] to-[#244e3c] text-[#f7f2e9] border-[#1a3d2e]">
        <div className="flex items-start gap-4">
          <BookOpen size={24} className="text-[#b8924a] flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-xl mb-3" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
              عادة الـ ١٥ دقيقة اليومية
            </h3>
            <p className="leading-loose mb-4 opacity-90">
              تخصيص ربع ساعة يومياً مع كلود تتراكم إلى ٩١ ساعة سنوياً من التطوير
              المركّز. اقتراح للتطبيق:
            </p>
            <div className="grid sm:grid-cols-3 gap-3 text-sm">
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <span className="text-[#b8924a] text-xs block mb-1">الإثنين-الأربعاء</span>
                <p>قراءة عميقة في كتاب أو مقال (مع كلود كمحاور)</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <span className="text-[#b8924a] text-xs block mb-1">الخميس</span>
                <p>تأمل في موقف من الأسبوع واستخراج درس مؤسسي</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <span className="text-[#b8924a] text-xs block mb-1">الأحد</span>
                <p>مراجعة لائحة/تعميم جديد + تخطيط أسبوعي</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function KnowledgePillar({ title, items }) {
  return (
    <div className="border border-[#e8dfc9] rounded-xl p-5 bg-[#faf6ec]/40">
      <h4
        className="text-[#1a3d2e] mb-3 pb-3 border-b border-[#e8dfc9]"
        style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}
      >
        {title}
      </h4>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-[#3a3a3a] flex items-start gap-2">
            <span className="text-[#b8924a] mt-1">◆</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ConfidentialitySection() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-[#5a1a1a] to-[#7a2a2a] text-[#f7f2e9] rounded-2xl p-8 md:p-10">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={22} className="text-[#f0c674]" />
          </div>
          <div>
            <span className="text-[11px] tracking-[0.4em] text-[#f0c674] uppercase block mb-2" style={{ fontFamily: '"Reem Kufi", sans-serif' }}>
              قسم حرج — اقرأ بتمعّن
            </span>
            <h2 className="text-3xl mb-3" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
              السرية المؤسسية وكلود
            </h2>
            <p className="leading-loose opacity-90">
              منصب أمين السر يضعك على معلومات عالية الحساسية: استراتيجيات،
              نزاعات داخلية، أرقام مالية، تقارير تنظيمية، بيانات شخصية. الاستخدام
              غير الواعي للذكاء الاصطناعي هنا قد يُحدث ضرراً مهنياً ونظامياً.
            </p>
          </div>
        </div>
      </div>

      <Card>
        <h3 className="text-xl text-[#1a3d2e] mb-5" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
          القاعدة العامة: مصفوفة ما يُلصق وما لا يُلصق
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-[#1a3d2e]">
                <th className="text-right py-3 px-3 text-[#1a3d2e]" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
                  نوع المحتوى
                </th>
                <th className="text-right py-3 px-3 text-[#1a3d2e]" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
                  الحكم
                </th>
                <th className="text-right py-3 px-3 text-[#1a3d2e]" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
                  البديل الآمن
                </th>
              </tr>
            </thead>
            <tbody className="text-[#3a3a3a]">
              <ConfRow
                content="أسماء أعضاء المجلس / الأشخاص"
                verdict="ممنوع"
                verdictColor="red"
                alt="استبدلها بـ [العضو الأول]، [الرئيس]، [المدير التنفيذي]"
              />
              <ConfRow
                content="أرقام مالية فعلية (إيرادات، تبرعات، رواتب)"
                verdict="ممنوع"
                verdictColor="red"
                alt="استخدم أرقاماً افتراضية أو نسب مئوية"
              />
              <ConfRow
                content="نزاعات أو شكاوى داخلية"
                verdict="ممنوع"
                verdictColor="red"
                alt="استخدم كلود لإطار حلّ عام، ثم طبّقه أنت بمعلوماتك"
              />
              <ConfRow
                content="مسودات قرارات قبل اعتمادها"
                verdict="بحذر"
                verdictColor="yellow"
                alt="جرّد المحتوى من التفاصيل المُعرِّفة قبل اللصق"
              />
              <ConfRow
                content="هيكل عام لمحضر / تقرير"
                verdict="مسموح"
                verdictColor="green"
                alt="استخدم كلود بحرية لبناء القوالب والصياغات"
              />
              <ConfRow
                content="أسئلة عن لوائح ونظم منشورة"
                verdict="مسموح"
                verdictColor="green"
                alt="هذه معلومات عامة، استثمر فيها كلود بقوة"
              />
              <ConfRow
                content="تطوير مهارات شخصية، قراءة، تأمل"
                verdict="مسموح"
                verdictColor="green"
                alt="بدون قيود — لا توجد معلومات مؤسسية حساسة"
              />
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <h3 className="text-xl text-[#1a3d2e] mb-5" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
          منهجية التجريد (Anonymization Workflow)
        </h3>
        <p className="text-[#3a3a3a] leading-loose mb-5">
          قبل لصق أي وثيقة في كلود، طبّق هذه الخطوات الخمس:
        </p>
        <ol className="space-y-4">
          {[
            { step: 'استبدل الأسماء بمتغيرات', detail: 'الشيخ محمد ← [العضو أ] / جمعية فلانية ← [الجهة]' },
            { step: 'استبدل الأرقام بنسب أو متغيرات', detail: '٤٫٢ مليون ريال ← [المبلغ] أو ١٠٠% كأساس' },
            { step: 'احذف التواريخ المُعرِّفة', detail: 'احتفظ بالشهر فقط، أو استبدلها بـ [التاريخ]' },
            { step: 'احذف الأماكن والمواقع المحددة', detail: 'مكتب الرياض، الفرع الفلاني ← [المقر]' },
            { step: 'اقرأ الناتج كأنه يصل لطرف خارجي', detail: 'لو وصل هذا النص لمنافس/صحفي، هل يكشف شيئاً؟' },
          ].map((item, i) => (
            <li key={i} className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-[#1a3d2e] text-[#b8924a] flex items-center justify-center flex-shrink-0 text-sm" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
                {String(i + 1).padStart(2, '٠')}
              </div>
              <div>
                <h4 className="text-[#1a3d2e] mb-1" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
                  {item.step}
                </h4>
                <p className="text-sm text-[#5a5a5a]">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      <Card>
        <h3 className="text-xl text-[#1a3d2e] mb-5" style={{ fontFamily: '"Reem Kufi"', fontWeight: 600 }}>
          توصية مؤسسية: ترقية الاشتراك
        </h3>
        <p className="text-[#3a3a3a] leading-loose mb-4">
          إذا كان الاستخدام مكثفاً، اطلب من جهتك ترقية اشتراك Claude إلى
          <span className="text-[#1a3d2e] font-medium"> Team / Enterprise</span> الذي
          يوفر:
        </p>
        <ul className="space-y-2 text-sm text-[#3a3a3a]">
          <li className="flex items-start gap-2">
            <span className="text-[#b8924a] mt-1">◆</span>
            <span>عدم استخدام بياناتك لتدريب النماذج (Zero Data Retention)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#b8924a] mt-1">◆</span>
            <span>إعدادات إدارية مركزية (SSO، تحكم في صلاحيات الفريق)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#b8924a] mt-1">◆</span>
            <span>مساحات عمل مشتركة بين الأمانة العامة والإدارة التنفيذية</span>
          </li>
        </ul>
        <p className="text-sm text-[#7a7a7a] mt-5 pt-4 border-t border-[#e8dfc9]">
          ⚠ حتى مع الاشتراك المؤسسي، تظل قاعدة "لا تُلصق ما لا يجب أن يُكتب في
          بريد عادي" قاعدة جيدة في البدايات.
        </p>
      </Card>
    </div>
  );
}

function ConfRow({ content, verdict, verdictColor, alt }) {
  const colors = {
    red: 'bg-[#5a1a1a]/10 text-[#5a1a1a] border-[#5a1a1a]/20',
    yellow: 'bg-[#b8924a]/10 text-[#8a6a30] border-[#b8924a]/30',
    green: 'bg-[#1a3d2e]/10 text-[#1a3d2e] border-[#1a3d2e]/20',
  };
  return (
    <tr className="border-b border-[#e8dfc9]">
      <td className="py-3 px-3">{content}</td>
      <td className="py-3 px-3">
        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs border ${colors[verdictColor]}`} style={{ fontFamily: '"Reem Kufi"', fontWeight: 500 }}>
          {verdict}
        </span>
      </td>
      <td className="py-3 px-3 text-[#5a5a5a]">{alt}</td>
    </tr>
  );
}

// ============= CONTENT DATA =============

const beforeMeetingCards = [
  {
    icon: ClipboardList,
    title: 'صياغة جدول الأعمال الاحترافي',
    description: 'تحويل قائمة بنود خام إلى جدول أعمال مرتب، مدروس التسلسل، محدد المدة لكل بند.',
    workflow: [
      'اجمع البنود من رئيس المجلس والمدير التنفيذي والإدارات',
      'صنّفها بنفسك مبدئياً (قرار / مناقشة / للعلم)',
      'استخدم القالب أدناه ليساعدك كلود في التسلسل والتوقيت',
      'راجع الناتج وعدّله بحسب طبيعة المجلس',
    ],
    prompt: `أعمل أمين سر مجلس إدارة في جهة بالقطاع غير الربحي بالرياض. ساعدني في إعداد مسودة جدول أعمال احترافي للاجتماع رقم [..] للسنة [..] بناءً على البنود التالية:

[الصق البنود هنا - بدون أرقام مالية حساسة أو أسماء أشخاص]

أحتاج جدول أعمال يتضمن:
١. التسلسل المنطقي (من البنود التي تتطلب طاقة ذهنية عالية إلى الأقل، مع مراعاة وضع الافتتاحيات والمتابعات في البداية)
٢. تخصيص وقت تقديري لكل بند بمنطق واقعي
٣. تصنيف كل بند: (للعلم/للمناقشة/لاتخاذ قرار)
٤. المرفقات المتوقع توفيرها لكل بند
٥. اقتراح للأسئلة المحورية التي قد يطرحها الأعضاء حول كل بند

اكتبه بصيغة جدول، ثم أتبعه بفقرة "ملاحظات الأمانة العامة" تنبه فيها لأي بنود قد تستهلك وقتاً أكثر من المخصص.`,
    tips: [
      'ابدأ دائماً بـ "أنا أمين سر..." حتى يضبط كلود نبرته الإدارية',
      'لا تكتفِ بالنتيجة الأولى، اطلب: "اقترح ترتيباً بديلاً يضع البنود الأقل خلافية أولاً"',
      'اطلب من كلود أن يتوقع البنود التي قد "تنفجر" زمنياً ويقترح حلاً',
    ],
  },
  {
    icon: Users,
    title: 'مذكرة إحاطة (Briefing) لرئيس المجلس',
    description: 'مساعدة الرئيس على دخول الاجتماع وهو ملمّ بكل بند — هذا من أهم أدوار أمين السر.',
    workflow: [
      'بعد اعتماد جدول الأعمال، اجمع الملف الكامل للاجتماع',
      'لكل بند، استخرج جوهر الموضوع في فقرة',
      'استخدم القالب لبناء مذكرة الإحاطة',
    ],
    prompt: `أحتاج إعداد مذكرة إحاطة (Briefing Note) لرئيس مجلس الإدارة قبل الاجتماع القادم. سأرسل لك ملخص كل بند، وأريد منك إعداد مذكرة احترافية بالشكل التالي لكل بند:

١. خلفية البند (٣ أسطر كحد أقصى)
٢. النقطة الجوهرية للنقاش
٣. القرار المطلوب (إن وجد) وخياراته
٤. النقاط التي يُحتمل أن يثيرها الأعضاء
٥. ٣ أسئلة استراتيجية يطرحها الرئيس لإثراء النقاش
٦. تنبيهات حساسة (هل في البند جانب نظامي/سمعة/خلاف داخلي؟)

البنود (بصياغة محايدة بدون أسماء أو أرقام حقيقية):
[الصق هنا]

اكتب المذكرة بنبرة احترافية موجزة، بحيث يقدر الرئيس يقرأها في ١٠ دقائق ويدخل الاجتماع بثقة كاملة.`,
    tips: [
      'هذه المذكرة تبني ثقة الرئيس فيك بشكل ضخم — استثمر فيها',
      'اطلب من كلود إضافة "مؤشر صعوبة البند" (سهل/متوسط/معقد) لكل بند',
      'إذا الرئيس جديد، اطلب من كلود تضمين "خلفية مؤسسية" أوسع',
    ],
  },
  {
    icon: Search,
    title: 'متابعة قرارات الاجتماع السابق',
    description: 'تحويل سجل القرارات إلى تقرير حالة منظم يدخل في بداية كل اجتماع.',
    prompt: `هذي قرارات اجتماع مجلس الإدارة السابق وحالة تنفيذ كل قرار (الأسماء مستبدلة بمتغيرات):

[الصق القرارات وحالاتها]

ساعدني في إعداد تقرير متابعة بالشكل التالي:
١. جدول مصنّف: (منفذ بالكامل / قيد التنفيذ / متأخر / لم يبدأ / متوقف لأسباب)
٢. تحليل القرارات المتأخرة: ما الأسباب المتكررة؟ هل يوجد نمط؟
٣. صياغة فقرة افتتاحية لـ "بند متابعة قرارات الاجتماع السابق" تُقرأ في الاجتماع
٤. توصيات مهنية للمجلس بشأن:
   - القرارات التي يجب تصعيدها
   - القرارات التي قد تحتاج إلغاء/تعديل بسبب تغير الظروف
   - مقترح لتحسين آلية المتابعة مستقبلاً`,
    tips: [
      'استخدم هذا التقرير في كل اجتماع — يبني انطباعاً قوياً عن انضباط الأمانة',
      'اطلب من كلود تتبع "متوسط زمن التنفيذ" كمؤشر يُعرض للمجلس',
    ],
  },
  {
    icon: FileText,
    title: 'تلخيص ملف الاجتماع المطوّل (Board Pack)',
    description: 'اختصار ٢٠٠ صفحة من الوثائق إلى ملخص قابل للقراءة في ٣٠ دقيقة.',
    prompt: `هذي وثيقة من ملف اجتماع مجلس الإدارة (تقرير / دراسة / مذكرة) — تم تجريدها من المعلومات الحساسة:

[الصق الوثيقة]

أعدّ لي ملخصاً تنفيذياً يصلح للأعضاء غير المتفرغين، يحتوي على:

١. الملخص في ٥ أسطر (Executive Summary)
٢. القرار المطلوب من المجلس بصياغة دقيقة
٣. أهم ٣ أرقام/حقائق يجب أن يتذكرها العضو
٤. المخاطر الرئيسية الثلاث
٥. الفرص المستقبلية
٦. الأسئلة التي يجب أن يسألها أي عضو ذكي
٧. ربط الموضوع باستراتيجية الجهة الأشمل (إن أمكن)

لا تنسخ من النص؛ أعد صياغته بأسلوبك. المخرج لازم يكون أقصر من النص الأصلي بنسبة ٩٠%.`,
    tips: [
      'هذا القالب يفيد الرئيس والأعضاء — يمكنك إرفاقه مع كل وثيقة',
      'اطلب صياغتين: واحدة للأعضاء التنفيذيين، وأخرى للأعضاء غير التنفيذيين',
    ],
  },
  {
    icon: Target,
    title: 'تحضير سيناريوهات الجلسة',
    description: 'استشراف ما قد يحدث في الاجتماع لتكون مستعداً لكل احتمال.',
    prompt: `هذا جدول الأعمال للاجتماع القادم:
[الصق الجدول]

وهذا سياق الجهة (دون تفاصيل حساسة): جمعية أهلية في الرياض، مجلس مكون من [..] أعضاء، الاتجاه السائد في المجلس [محافظ مالياً/توسعي/منقسم]، آخر قرارات خلافية كانت حول [موضوع عام].

ساعدني في إعداد "خريطة سيناريوهات" للاجتماع:
١. لكل بند، ما السيناريو الأرجح؟ (موافقة سريعة / نقاش طويل / تأجيل / خلاف)
٢. ما البنود التي قد تستهلك أكثر من وقتها المخصص؟
٣. ما البنود التي قد تتسبب في توتر بين الأعضاء؟
٤. ما الإجراءات الاحترازية التي يستطيع أمين السر اتخاذها مسبقاً؟ (مادة إضافية، استشارة مسبقة، إعادة صياغة بند..)
٥. ما خطة الـ B إذا انحرف الاجتماع عن مساره؟`,
    tips: [
      'هذا التمرين يطور حسك المؤسسي بمرور الوقت',
      'احفظ السيناريوهات قبل الاجتماع وقارنها بما حدث فعلاً — درس ذاتي قوي',
    ],
  },
];

const duringMeetingCards = [
  {
    icon: Search,
    title: 'استيضاح سريع لمصطلح أو مفهوم',
    description: 'عضو يستخدم مصطلحاً تقنياً/قانونياً ولا تريد قطع الجلسة — اسأل كلود في الخلفية.',
    prompt: `أنا في اجتماع مجلس إدارة الآن. عضو ذكر مصطلح: "[المصطلح]"

أحتاج فهماً سريعاً (أقل من ٣٠ ثانية):
- التعريف بسطر واحد
- الاستخدام في سياق حوكمة القطاع غير الربحي
- لماذا قد يطرحه عضو في هذا السياق؟
- هل هناك أبعاد نظامية/سعودية يجب أن أنتبه لها؟

كن مكثفاً. لا مقدمات.`,
    tips: [
      'احتفظ بهذا القالب جاهزاً في "ملاحظاتك السريعة" بالجوال',
      'كلما تعلمت مصطلحاً، سجّله — ستلاحظ تكراره عبر الاجتماعات',
    ],
  },
  {
    icon: ScrollText,
    title: 'صياغة فورية لمنطوق قرار',
    description: 'المجلس يتفق على شيء ويريد إثباته كقرار — تحتاج صياغة دقيقة فوراً.',
    prompt: `المجلس اتفق الآن على التالي (بصياغة عامية أو مختصرة):
"[اكتب جوهر الاتفاق]"

صغ منطوق قرار رسمي يصلح للمحضر، يتضمن:
- صياغة "قرر المجلس..." (بالفعل الماضي)
- تحديد الجهة المخاطبة بالقرار (إن وجدت)
- الإسناد إلى الصلاحية النظامية أو اللائحية
- موعد النفاذ والمتابعة
- لغة قانونية رسمية بدون تعقيد

أعطني ٣ صياغات بدرجات إلزام مختلفة (إلزامية صريحة / تفويضية / استشارية)، لأختار الأنسب.`,
    tips: [
      'وجود ٣ صياغات يعطيك مرونة لمناقشة الفروقات مع الرئيس قبل التثبيت',
      'القرار المكتوب بصياغة قانونية يحمي الجميع — استثمر في دقّته',
    ],
  },
  {
    icon: Lightbulb,
    title: 'تحويل ملاحظات صوتية إلى نقاط منظمة',
    description: 'إذا كنت تسجل صوتياً أو تكتب بسرعة، حوّل الفوضى إلى تنظيم لحظي.',
    prompt: `هذي ملاحظاتي الخام من النقاش الجاري الآن (بدون أسماء حقيقية):

"[الصق الملاحظات الخام]"

نظّمها في:
١. النقاط الجوهرية (ما الذي قيل فعلاً؟)
٢. التساؤلات المفتوحة
٣. الاتفاقات المبدئية
٤. الخلافات وأطرافها (بمتغيرات: العضو أ، العضو ب)
٥. القرار النهائي (إن وُجد)
٦. ما يحتاج توثيقه لاحقاً في المحضر

كن أميناً لما قيل فقط، لا تضيف من عندك.`,
    tips: [
      'هذا القالب يحول كلود إلى مساعد محضر فوري',
      'حدد لكلود: "كن أميناً لما قيل فقط" لتجنب الإسهاب',
    ],
  },
];

const afterMeetingCards = [
  {
    icon: ScrollText,
    title: 'صياغة محضر الاجتماع الكامل',
    description: 'تحويل ملاحظاتك الخام إلى محضر رسمي يصلح للأرشيف والمراجعة التنظيمية.',
    workflow: [
      'اكتب ملاحظاتك بسرعة بعد الاجتماع مباشرة (في خلال ٢٤ ساعة)',
      'جرّد الملاحظات من الأسماء الحقيقية (استبدلها بمتغيرات)',
      'استخدم القالب لإعداد المسودة',
      'أعد إدخال الأسماء يدوياً وراجع المحضر بعينك',
    ],
    prompt: `هذي ملاحظاتي الخام من اجتماع مجلس الإدارة، بعد تجريدها من الأسماء والأرقام الحساسة:

[الصق الملاحظات]

اكتب مسودة محضر اجتماع رسمي يلتزم بالمعايير المؤسسية المعتمدة في الجهات غير الربحية السعودية، ويتضمن:

١. الديباجة:
   - رقم الاجتماع وتاريخه ومكانه
   - فقرة افتتاحية إسلامية مختصرة
   - الحاضرون والغائبون (بالمتغيرات الآن)
   - النصاب القانوني
   - ذكر اعتماد محضر الاجتماع السابق

٢. الجسم الرئيسي:
   - بنود جدول الأعمال بالترتيب الذي نوقشت به فعلاً
   - لكل بند: ملخص النقاش (موضوعي، بدون انحياز)، ثم القرار المتخذ بصياغة قانونية واضحة
   - التصويت إن وُجد (بالأرقام)

٣. الخاتمة:
   - الموضوعات المؤجلة للاجتماع القادم
   - تاريخ الاجتماع التالي
   - فقرة الختام والاعتماد

اكتبه بأسلوب رسمي محايد، بصيغة الفعل المضارع للوقائع والماضي للقرارات. تجنب أي صيغة تحمل رأي أمين السر.`,
    tips: [
      'احتفظ دائماً بالمحضر كـ "مسودة (Draft)" حتى يعتمده الرئيس',
      'اطلب صياغتين: مفصلة (للأرشيف) ومختصرة (للتوزيع)',
      'تأكد من إعادة الأسماء الحقيقية بدقة قبل الاعتماد',
    ],
  },
  {
    icon: Target,
    title: 'استخراج جدول مهام (Action Items)',
    description: 'تحويل القرارات إلى جدول متابعة عملي يصلح كأداة عمل أسبوعية.',
    prompt: `من محضر الاجتماع التالي، استخرج جدول مهام منظم:

[الصق المحضر بعد تجريده]

الجدول يحتوي على الأعمدة:
| رقم القرار | المهمة | المسؤول (المتغير) | الموعد النهائي | الأولوية | المخرج المتوقع | معيار الإنجاز |

ثم أتبع الجدول بـ:
- ٣ مخاطر متوقعة في تنفيذ هذه القرارات
- اقتراح لإيقاع المتابعة (أسبوعي/شهري) لكل مهمة
- صياغة بريد إلكتروني موحد يُرسل لكل مسؤول يُذكّره بمسؤولياته

كلما كان الجدول صالحاً للنسخ المباشر إلى Excel، كلما كان أفضل.`,
    tips: [
      'هذا الجدول هو "نظام إدارة المهام" غير الرسمي للأمانة',
      'راجعه أسبوعياً مع المدير التنفيذي وحدّث الحالات',
    ],
  },
  {
    icon: Mail,
    title: 'صياغة بريد إعلامي بعد الاجتماع',
    description: 'إبلاغ الأطراف ذات العلاقة (إدارة، فريق) بالقرارات بصياغة احترافية.',
    prompt: `بعد اجتماع المجلس، أحتاج صياغة بريد إلكتروني احترافي يُرسل إلى [الجهة المستقبلة - مثلاً: المدير التنفيذي / فريق الإدارة / لجنة معينة] لإبلاغهم بالقرارات ذات العلاقة بهم فقط.

القرارات (بصياغة عامة):
[الصق القرارات]

اكتب البريد بحيث:
- يبدأ بمقدمة مختصرة (الاجتماع رقم.. بتاريخ..)
- يستعرض القرارات ذات العلاقة بهم فقط (لا تكشف قرارات أخرى)
- يحدد ما هو متوقع منهم بدقة
- يضع المواعيد بوضوح
- يختم بعرض دعم الأمانة العامة في حال احتاجوا توضيحاً

النبرة: رسمية، ودودة، حازمة في المواعيد. باللغة العربية الفصحى الإدارية.`,
    tips: [
      'اطلب نسخة بالعربية وأخرى بالإنجليزية إذا كان فريقك مختلطاً',
      'احتفظ بنماذج البريد المعتمدة وأعد استخدامها',
    ],
  },
  {
    icon: ScrollText,
    title: 'صياغة قرار مكتوب (Written Resolution)',
    description: 'في الحالات العاجلة بين الاجتماعات، تُصاغ القرارات بالتمرير الكتابي.',
    prompt: `أحتاج صياغة قرار مكتوب لمجلس الإدارة (Written Resolution) ليُمرَّر بين الأعضاء بدون اجتماع، استناداً إلى المادة التي تجيز ذلك في اللائحة الأساسية.

موضوع القرار: [اشرح بصياغة عامة]
السبب الموجب: [لماذا الحاجة لقرار عاجل؟]
الخيار المطلوب الموافقة عليه: [ما هو]

اكتب وثيقة القرار المكتوب متضمنة:
١. الديباجة (رقم القرار، التاريخ، الإسناد النظامي للتمرير الكتابي)
٢. السبب الموجب (في فقرة واحدة)
٣. الخيارات المطروحة (إن وجدت بدائل)
٤. منطوق القرار النهائي
٥. مساحة لتوقيع كل عضو + تاريخ الموافقة
٦. خانة لتسجيل الاعتراضات أو التحفظات
٧. ملاحظة بأن القرار يُدرَج في محضر الاجتماع التالي

لغة قانونية رصينة، بسيطة، خالية من اللبس.`,
    tips: [
      'القرار المكتوب أداة قوية للحالات العاجلة، لكن لا تُسرف في استخدامه',
      'تأكد دائماً أن اللائحة الأساسية تجيز التمرير الكتابي في حالة قرارك',
    ],
  },
];

const dailyTasksCards = [
  {
    icon: Mail,
    title: 'صياغة المراسلات الإدارية الرسمية',
    description: 'الخطابات الرسمية للجهات التنظيمية، وزارات، شركاء، أعضاء.',
    prompt: `أحتاج صياغة خطاب رسمي بالعربية الفصحى الإدارية المعتمدة في المراسلات الحكومية السعودية.

المرسَل إليه: [الجهة]
الموضوع العام: [الموضوع]
السياق المختصر: [دون تفاصيل حساسة]
الهدف من الخطاب: (إبلاغ / طلب / اعتذار / تأكيد / استفسار)
النبرة المطلوبة: (رسمية محايدة / حازمة دبلوماسية / تعاونية)

الخطاب يجب أن يتضمن:
- البسملة
- التحية المناسبة لمكانة المرسل إليه
- جملة افتتاحية تربط بمراسلة سابقة (إن وجدت) أو تعرّف بالموضوع
- جسم الخطاب في فقرات قصيرة واضحة
- الخاتمة المناسبة
- التوقيع المؤسسي (المنصب فقط، بدون اسم)

تجنب الإسهاب أو الجمل الإنشائية التي لا تحمل معنى. الإيجاز الرسمي أفضل من التطويل.`,
    tips: [
      'احفظ القوالب المعتمدة في جهتك واطلب من كلود تطبيقها',
      'اطلب: "اقترح صياغتين بدرجتي حدّة مختلفتين"',
    ],
  },
  {
    icon: FileText,
    title: 'مراجعة لائحة أو وثيقة حوكمة',
    description: 'قراءة نقدية لمسودة لائحة قبل عرضها على المجلس.',
    prompt: `هذي مسودة [نوع الوثيقة: لائحة / سياسة / دليل]، أحتاج مراجعتها من زاوية أمين سر مجلس الإدارة:

[الصق الوثيقة بعد تجريدها]

راجعها وأعطني تقرير مراجعة منظم:

١. التماسك الداخلي:
   - هل توجد تناقضات بين الفقرات؟
   - هل التعريفات في البداية مستخدمة بشكل متسق؟
   - هل الإحالات الداخلية صحيحة؟

٢. التوافق النظامي:
   - أي بند قد يخالف نظام الجمعيات والمؤسسات الأهلية؟
   - أي بند قد يخالف لوائح المركز الوطني لتنمية القطاع غير الربحي؟
   - هل البنود المتعلقة بالمالية تتوافق مع متطلبات الإفصاح؟

٣. الفجوات:
   - ما الذي ينقص؟ (مثلاً: لا توجد آلية تظلم، لا يوجد تعريف لتعارض المصالح..)

٤. صياغة المنطوق:
   - أي بند صياغته تحتمل التأويل؟
   - أي بند يضع التزاماً مفتوحاً بدون سقف زمني/مالي؟

٥. توصيات التحسين:
   - بترتيب الأولوية (حرج / مهم / تحسيني)

٦. تنبيه أمين السر للمجلس:
   - إذا ستعرض هذي الوثيقة في الاجتماع، ما النقاط الحرجة الـ ٣ التي يجب لفت انتباه المجلس لها قبل التصويت؟`,
    tips: [
      'هذا أحد أقوى استخدامات كلود لأمين السر',
      'لا تعتمد على المخرج كأنه فتوى نظامية — استخدمه كنقطة بداية للمراجعة الإنسانية',
    ],
  },
  {
    icon: BookOpen,
    title: 'تلخيص لائحة/تعميم تنظيمي جديد',
    description: 'صدرت لائحة جديدة من المركز الوطني أو الوزارة — ما تأثيرها عليك؟',
    prompt: `صدر تعميم/لائحة جديدة من [الجهة]:

[الصق النص الكامل]

أعدّ لي تحليلاً تنفيذياً:

١. الملخص في ٧ نقاط (ما الذي تقوله الوثيقة فعلاً؟)
٢. التغييرات الجوهرية: ما الذي اختلف عن الوضع السابق؟
٣. تطبيقها علينا: لو أن الجهة جمعية أهلية بالقطاع غير الربحي بحجم متوسط، ما البنود التي تنطبق علينا تحديداً؟
٤. الأثر العملي:
   - تعديلات مطلوبة على لوائحنا الداخلية
   - إضافات لجدول أعمال مجلس الإدارة القادم
   - تكاليف محتملة (وقت / مال / موارد بشرية)
   - مخاطر عدم الامتثال
٥. خطة الامتثال (٣٠/٦٠/٩٠ يوماً)
٦. مذكرة موجزة (نصف صفحة) تُرفع لرئيس المجلس`,
    tips: [
      'أنشئ ملف "اللوائح والتعاميم" واحفظ فيه ملخصات كلود مع المراجع الأصلية',
      'هذا الاستخدام يضعك في صدارة فريق الجهة معرفياً',
    ],
  },
  {
    icon: Users,
    title: 'إعداد عرض تقديمي مختصر',
    description: 'بناء هيكل عرض من فكرة إلى مسودة جاهزة.',
    prompt: `أحتاج إعداد عرض تقديمي للمجلس حول موضوع: [الموضوع]
المدة المتاحة: [..] دقيقة
الجمهور: مجلس إدارة (متفاوت في عمق المعرفة بالموضوع)
الهدف: (إعلامي / للحصول على قرار / للحصول على توجيه)

اقترح هيكلاً متكاملاً يتضمن:
١. خريطة العرض شريحة بشريحة (مع عنوان كل شريحة + النقاط الرئيسية فيها)
٢. الشريحة الافتتاحية: كيف ألفت الانتباه في ٣٠ ثانية؟
٣. الشريحة المحورية: ما الرسالة الواحدة التي يجب أن يخرج بها العضو لو نسي كل شيء آخر؟
٤. شريحة "ماذا نطلب من المجلس" بصياغة قرار محتمل
٥. شريحة الأسئلة المتوقعة وإجاباتها (Q&A المتوقع)
٦. شريحة الخاتمة التي تترك أثراً

كل شريحة ٢-٤ نقاط فقط، لا تستخدم فقرات طويلة في الشرائح.`,
    tips: [
      'اطلب أيضاً "نص ما سأقوله شفهياً مع كل شريحة" كـ Speaker Notes',
      'العروض القصيرة المركّزة تُحدث أثراً أعمق من العروض الطويلة',
    ],
  },
];

const growthCards = [
  {
    icon: BookOpen,
    title: 'القراءة العميقة بمساعدة كلود',
    description: 'حول كل كتاب تقرأه إلى محاور تفاعلي يعمّق فهمك.',
    workflow: [
      'اختر كتاباً جوهرياً (٣ كتب سنوياً أفضل من ١٢ كتاب سطحي)',
      'استخدم القالب لاستخراج المفاهيم',
      'بعد قراءة كل فصل، حاور كلود حول ما فهمت',
      'في نهاية الكتاب، اطلب خطة تطبيق ٣٠ يوم',
    ],
    prompt: `قرأت كتاب "[اسم الكتاب]" للمؤلف [..]. ساعدني في تحويله إلى أداة تطوير عملي بدلاً من معلومات نسيت.

أعدّ لي:
١. الفكرة الجوهرية للكتاب في فقرة واحدة
٢. أهم ٧ مفاهيم/أدوات/نماذج قدمها المؤلف
٣. لكل مفهوم: شرح في سطرين + كيف أطبقه تحديداً في عملي كأمين سر مجلس إدارة في القطاع الثالث؟
٤. أمثلة من السياق السعودي (إن أمكن)
٥. الفجوات أو الانتقادات: ما الذي لم يقله المؤلف؟ ما الذي قد لا ينطبق على بيئتنا؟
٦. خطة تطبيق ٣٠ يوماً: 
   - الأسبوع الأول: مفهوم واحد + تجربة واحدة
   - الأسبوع الثاني: مفهوم آخر + تجربة
   - وهكذا
٧. سؤال تأملي واحد أحمله معي طويلاً بعد إغلاق الكتاب`,
    tips: [
      'اقرأ كتباً عن الحوكمة، القيادة، الذكاء العاطفي، الكتابة الإدارية',
      'احتفظ بـ "دفتر مفاهيم" تجمع فيه ما استخرجته من كل كتاب',
    ],
  },
  {
    icon: GraduationCap,
    title: 'خارطة طريق لتطوير مهارة معينة',
    description: 'بدلاً من القراءة العشوائية، خطة منهجية ٩٠ يوماً.',
    prompt: `أبي أطور مهارتي في: [الحوكمة المؤسسية / صياغة المحاضر القانونية / إدارة المخاطر للجمعيات / الإفصاح المالي للقطاع غير الربحي / .. ]

مستواي الحالي: [مبتدئ / متوسط / متقدم]
الوقت المتاح أسبوعياً: [.. ساعات]
هدفي: [ما الذي أريد إنجازه في نهاية الـ ٩٠ يوماً؟]

اقترح خارطة طريق منهجية:

— الأشهر الثلاثة بنظرة شاملة:
الشهر الأول: [الموضوع/الهدف]
الشهر الثاني: [الموضوع/الهدف]
الشهر الثالث: [الموضوع/الهدف]

— تفصيل أسبوعي للشهر الأول:
الأسبوع ١: المحور / المصادر (كتب، مقالات، فيديوهات) / تطبيق عملي / مؤشر تقدم
الأسبوع ٢: ..
(وهكذا)

— أدوات التقييم الذاتي:
- اختبار قبلي ذاتي
- اختبار بعدي ذاتي
- مؤشرات سلوكية ملاحظة (هل تغير شيء في عملي اليومي؟)

— محطات المراجعة:
- نهاية اليوم ٣٠: ماذا أتقنت؟ ماذا تأخر؟ هل أعدّل الخطة؟
- نهاية اليوم ٦٠: مراجعة مماثلة
- نهاية اليوم ٩٠: تقييم شامل وتحديد المسار التالي

ركّز على المصادر التي تنطبق على البيئة السعودية والخليجية حيث أمكن.`,
    tips: [
      'لا تطلق ٣ خرائط في وقت واحد — مهارة واحدة مرة',
      'شارك نتائجك مع زميل/مرشد للمساءلة',
    ],
  },
  {
    icon: PenLine,
    title: 'التأمل المهني الأسبوعي',
    description: 'ساعة كل خميس مع كلود لاستخراج دروس الأسبوع.',
    prompt: `هذا تأمل مهني أسبوعي. سأشارك معك أحداث الأسبوع المهنية بصيغة عامة (بدون أسماء/أرقام حقيقية)، وأحتاج منك مساعدتي في استخراج التعلم العميق.

أحداث الأسبوع:
- موقف ١: [..]
- موقف ٢: [..]
- إنجاز يستحق الذكر: [..]
- إخفاق أو شعور بعدم الكفاءة: [..]
- تفاعل مهم مع شخص (بالمتغيرات): [..]

ساعدني في:
١. استخراج النمط: هل تتكرر مواقف معينة في حياتي المهنية؟ هل أنا في حلقة معينة؟
٢. التعلم العميق: ما الذي يحاول كل موقف أن يعلمني إياه عن نفسي؟ عن المؤسسة؟
٣. الفجوة: أين الفجوة بين ما أردت أن أكون عليه هذا الأسبوع وما كنت عليه فعلاً؟
٤. النقاط العمياء: ما الذي قد لا أراه في نفسي مما يبدو واضحاً من خارج؟
٥. السؤال الحاد: اطرح عليّ سؤالاً واحداً صعباً يستفز تفكيري للأسبوع القادم
٦. النية للأسبوع القادم: ما الذي سأركّز عليه؟ ولا تجعل النية إنجازاً، اجعلها سلوكاً يومياً قابلاً للقياس.

كن صريحاً معي، لا تتجمّل في إجاباتك.`,
    tips: [
      'هذا التأمل بمرور الوقت يطور وعياً ذاتياً نادراً',
      'احفظ التأملات في ملف وارجع لها بعد ٦ أشهر — ستدهش من النمو',
    ],
  },
  {
    icon: Target,
    title: 'محاكاة موقف قبل خوضه',
    description: 'قبل اجتماع صعب أو محادثة حساسة، تدرّب مع كلود.',
    prompt: `سأخوض موقفاً مهنياً صعباً قريباً وأبي أتدرب عليه أولاً. الموقف:

[اشرح الموقف بصيغة عامة - مثلاً: محادثة حساسة مع رئيس المجلس حول.. / عرض موقف في اجتماع قد يثير اعتراضاً..]

السياق:
- العلاقة مع الطرف الآخر: [مهنية / متوترة / جديدة]
- ما يهمه (من تجربتي معه): [..]
- ما أتوقع أن يكون رد فعله: [..]
- هدفي من المحادثة: [..]
- المخاطر إن سارت بشكل سيء: [..]

أبيك:
١. تتقمص شخصية الطرف الآخر (بحسب السياق الذي ذكرته) وتحاورني كأنك هو
٢. ابدأ بأصعب ردود فعل ممكنة لتختبر صلابتي
٣. بعد المحاكاة، أعطني ملاحظات: أين ضعفت في حججي؟ أين انفعلت؟ أين فقدت السيطرة؟
٤. اقترح ٣ استراتيجيات للمحادثة الفعلية
٥. اقترح صيغة افتتاحية وصيغة ختامية

لا تكن متساهلاً معي. هدف التدريب أن أخرج للموقف الحقيقي وأنا مستعد لأسوأ السيناريوهات.`,
    tips: [
      'هذا التمرين يقلل قلقك ويرفع جودة أدائك بشكل ملحوظ',
      'بعد الموقف الفعلي، عُد لكلود وقارن: كيف اختلف عن المحاكاة؟',
    ],
  },
  {
    icon: Sparkles,
    title: 'بناء سيرتك المهنية بمنطق المسار',
    description: 'منصب أمين السر بوابة لأدوار قيادية أكبر — خطط لذلك.',
    prompt: `أنا أمين سر مجلس إدارة في القطاع الثالث، طموحي على المدى البعيد [مثلاً: أن أكون مدير حوكمة في جهة كبرى / أمين سر لمجلس مدرج / أنشئ شركتي الخاصة في الاستشارات الحوكمية / ..]

ساعدني في بناء "خارطة مسار مهني" استراتيجية:

١. تشخيص الموقع الحالي:
   - ما المهارات التي يمتلكها أمين سر متمرس عادة؟
   - ما المهارات التي ينقصني تطويرها للوصول للهدف؟
   - ما الفجوات الحرجة (Critical Gaps)؟

٢. الخطوة التالية المنطقية:
   - ما الأدوار التي تأتي بعد منصبي عادة؟
   - ما الذي يجب أن أُتقنه قبل القفز للدور التالي؟
   - ما الإشارات التي تخبرني أني جاهز؟

٣. بناء السمعة المهنية:
   - ما الإنجازات/المخرجات التي يجب أن تكون في "ملفي" قبل ٣ سنوات؟
   - هل من قيمة في الكتابة العامة (مقالات، LinkedIn) عن مجالي؟
   - هل من شهادات مهنية معتبرة في القطاع الثالث السعودي؟ (مثل GCC BD، CGI)

٤. الشبكة المهنية:
   - من الأشخاص/الجهات التي يجب أن أكون قريباً منها؟
   - كيف أبني علاقة مع جيل من زملاء المنصب يكون شبكة دعم؟

٥. خطة الـ ٣ سنوات (سنة بسنة):
   - السنة الأولى: التركيز
   - السنة الثانية: التركيز
   - السنة الثالثة: التركيز

كن استراتيجياً وصريحاً. لا تعطني تعميمات.`,
    tips: [
      'كرر هذا التمرين كل ستة أشهر — المسار ليس خطاً مستقيماً',
      'ناقش المخرج مع شخص أكبر منك خبرة (مرشد) لتحدّيه',
    ],
  },
];
