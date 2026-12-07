// All page content. Paths mirror the live site's URLs so this can drop in without redirects.
import { SITE, href, esc, img, cld, srcset, icon, mediaInfo } from './site.mjs';
import { NAV, enquiryForm } from './layout.mjs';

const Y = SITE.admissionsYear;
// Hero photos sit under a dark overlay, so Cloudinary's "eco" quality is visually identical and much lighter.
export const HQ = 'auto:eco';

function heroPicture(name, alt, ar, mobileAr) {
  const m = mediaInfo(name);
  const [a, b] = ar.split(':').map(Number);
  const maxW = Math.min(m.w, Math.floor((m.h * a) / b));
  const w = Math.min(1440, maxW);
  return `<picture>
<source media="(max-width: 700px)" srcset="${srcset(name, 728, mobileAr, HQ)}" sizes="100vw">
<img src="${cld(name, w, ar, HQ)}" srcset="${srcset(name, 1440, ar, HQ)}" sizes="100vw" width="${w}" height="${Math.round((w * b) / a)}" alt="${esc(alt)}" fetchpriority="high" decoding="async">
</picture>`;
}

const allLinks = Object.fromEntries(NAV.flatMap((g) => g.items).map(([t, p]) => [p, t]));

// ---------------------------------------------------------------- home
const homeFaq = [
  [
    'Which grades does Ecole Globale admit?',
    'Ecole Globale is a fully residential girls-only school. It admits students from Grade IV to Grade XII, subject to an entrance assessment and interaction.',
  ],
  [
    'Which curriculum does the school follow, CBSE or Cambridge?',
    'Both. The CBSE curriculum runs from Class IV to XII. From Grade IX, students can choose the Cambridge International pathway instead: IGCSE in Grades IX and X, then Cambridge AS and A Levels in Grades XI and XII.',
  ],
  [
    `What are the fees for ${Y}?`,
    `For Indian and SAARC students, one-time fees are a registration fee of INR 25,000, an admission fee of INR 1,00,000 and a refundable caution deposit of INR 1,00,000. Each of the two terms costs INR 2,51,835 (school fee) plus INR 3,11,535 (boarding fee), with an imprest deposit of INR 90,000. See the <a href="${href('admission/fees-structure')}">full fee structure</a>, including international fees.`,
  ],
  [
    'How does the admission process work?',
    `Register with the registration form and fee, a copy of the birth certificate, Aadhaar card, two passport photographs and the latest progress report. The candidate then takes an assessment in English, Science and Mathematics, followed by an interaction with the family. Seats are offered in order of merit. <a href="${href('admission/admission-procedure')}">Read the admission procedure</a>.`,
  ],
  [
    'Where in Dehradun is the school?',
    'The campus is at Village Horawalla, Chakrata Road, near Sahaspur, Dehradun, Uttarakhand 248197, in the Doon Valley, away from the city traffic.',
  ],
  [
    'How are boarders looked after?',
    'There are six boarding houses of about 65 girls each: one for Grades IV to VII and five senior houses for Grades VIII to XII. Each house has a Head of Pastoral Care, Housemistress, House Mother, Matron and three Sahayikas, supported by house tutors and the school counsellor.',
  ],
  [
    'How safe is the campus?',
    'The campus has an eight-foot boundary wall with concertina fencing, trained male and female security staff around the clock, CCTV across the campus and controlled visitor entry. Male staff do not enter the boarding houses.',
  ],
  [
    'Which sports can students take up?',
    'Every girl chooses two sports a year from shooting, basketball, badminton, swimming (Olympic-size pool), football, martial arts, squash, pickleball, athletics, lawn tennis, table tennis, equestrian, yoga and Zumba.',
  ],
];

const pillars = [
  ['academic-excellence', 'Academic excellence', 'CBSE from Class IV to XII and the Cambridge IGCSE and A Level pathway, taught in technology-rich classrooms by subject specialists.', 'academic/about-cbse-programme', 'Explore academics', 'Two students carrying out a chemistry experiment in the school laboratory'],
  ['safety-wellbeing', 'Safety and well-being', 'A walled, CCTV-monitored campus with round-the-clock security, female-only boarding staff and a behavioural counsellor.', 'student-life/safety-well-being', 'How we keep girls safe', 'Senior students in school blazers standing together'],
  ['pastoral-care', 'Pastoral care', 'Six boarding houses of about 65 girls, each with its own housemistress, house mother and matron caring for students day and night.', 'pastoral-care/overview', 'Life in the boarding houses', 'House captains in sashes marching at the school investiture ceremony'],
  ['ecole-globale-international-girls-school', 'Campus and facilities', 'A green, Wi-Fi enabled campus with an Olympic-size pool, shooting range, squash and tennis courts and five playing fields.', 'student-life/athletic-excellence', 'See sports facilities', 'The main school building and gardens on the Ecole Globale campus'],
  ['internationalism-1', 'Global exposure', 'Cambridge qualifications, exchange programmes and educational trips abroad, such as the annual study tour to Italy and Switzerland.', 'academic/about-cie-programme', 'The Cambridge pathway', 'Ecole Globale students on a school trip at St Peter\'s Square in Rome'],
  ['activities-clubs-3', 'Clubs and the arts', 'Fifteen clubs, from music, dance and pottery to MUN, debate, photography and entrepreneurship, with showcases on Founder\'s Day.', 'activities-clubs', 'Browse clubs', 'Students performing Indian classical music on stage with tabla and harmonium'],
];

const tiles = [
  ['life-at-ecole-768x1024', 'Life at Ecole', 'pastoral-care/overview', 'A smiling student studying outdoors with her classmates'],
  ['athletic-excellence-2', 'Athletic excellence', 'student-life/athletic-excellence', 'Two students competing in an inter-school basketball match'],
  ['creative-pursuits-768x1024', 'Creative pursuits', 'activities-clubs', 'A dancer in a flowing costume performing on stage'],
  ['culture-traditions-768x1024', 'Culture and traditions', 'activities-clubs', 'A student celebrating Holi surrounded by green colour'],
  ['convocation-image-1', 'Graduation day', 'academic/about-cie-programme', 'Graduating students throwing their caps in the air at convocation'],
];

const quotes = [
  ['gunisha-arora-testimonial', 'Gunisha Arora', 'Alumna, now runs an architecture firm in Mumbai', 'Ecole Globale has been the foundation of what I am as a person today. It taught me leadership, confidence and improved my sport spirit. Because of the support of my teachers I understood that I wanted a career in architecture, and I am now successfully running my own architecture firm in Mumbai.'],
  ['izariya-dasd', 'Abdul and Uzma Khan', 'Parents of Izariya (Grade 5)', 'Choosing Ecole Globale was our best decision. My once-shy daughter has blossomed into a confident, enthusiastic learner. She now excels in academics and activities, even winning a gold medal in swimming.'],
  ['rajat-1', 'Dr. Rajat Dang', 'Father of Saisha (Grade 7)', 'As parents, we were very apprehensive about sending our daughter to a boarding school. It has been exactly a year, and our child feels safe and supported here. The dedication of the teachers and staff is commendable.'],
  ['archana', 'Ms. Archana', 'Mother of Sharvi Sharma (Grade 10)', 'A remarkable institution that excels in nurturing its students personally and academically. Prioritising students\' needs, excellent facilities and encouraging extracurricular activities contribute to all-round development.'],
  ['sara1-1', 'Zubia and Munir Bari', 'Parents of Sara (Grade 9)', 'The array of extracurricular activities and opportunities has helped her discover her passion and talents in ways we never imagined. Knowing she is thriving in such a nurturing, structured environment gives me immense peace of mind.'],
  ['ananya-pande', 'Ananya Pande', 'TGT Social Science and House Mistress', 'As a teacher and a house mistress, every day I get to create lessons, connect with students and see them grow. The opportunity to make a difference in young lives makes it all worth it.'],
];

const universities = [
  ['the-london-school-of-economics-and-political-science', 'London School of Economics and Political Science'],
  ['university-of-toronto', 'University of Toronto'],
  ['university-of-melbourne', 'University of Melbourne'],
  ['university-of-manchester', 'University of Manchester'],
  ['monash-university', 'Monash University'],
  ['university-of-sydney-logo', 'University of Sydney'],
  ['university-of-delhi', 'University of Delhi'],
  ['nift-logo', 'National Institute of Fashion Technology (NIFT)'],
];
const affiliations = [
  ['central-board-of-secondary-education-cbse', 'Central Board of Secondary Education (CBSE)'],
  ['cambridge-international-examination', 'Cambridge International Education'],
  ['boarding-school-association-of-india', 'Boarding Schools\' Association of India'],
  ['the-international-award-for-young-people', 'The International Award for Young People'],
];
const press = [
  ['business', 'Ecole Globale\'s ascent to India\'s No. 1 girls\' boarding school', 'Feature on the school\'s rise in national rankings'],
  ['experiential-learning-in-europe-1', 'Experiential learning in Europe', 'Asia Business Outlook on the nine-day study tour to Italy and Switzerland'],
  ['how-ecole-is-developing-an-mun-culture', 'How Ecole is developing an MUN culture', 'On Model United Nations as a platform for student voice'],
  ['tribune', 'Ecole Globale excels at CBSE examinations', 'Coverage of the school\'s board examination results'],
];

const logoList = (list) =>
  `<ul class="logos">${list.map(([n, a]) => `<li>${img(n, { alt: a, w: 180, sizes: '180px' })}</li>`).join('')}</ul>`;

const faqHtml = (faq) =>
  `<div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><div><p>${a}</p></div></details>`).join('')}</div>`;

const enquireBand = (heading = `Admissions ${Y} are open`) => `<section class="section band" id="enquire" aria-labelledby="enquire-h">
<div class="wrap enquire-grid">
<div>
<p class="eyebrow">Book a campus tour</p>
<h2 id="enquire-h">${heading}</h2>
<p class="lead">Visit the campus, meet the housemistresses and see the classrooms, boarding houses and sports facilities for yourself. Leave your number and the admissions office will call you back.</p>
<ul class="contact-list">
<li>${icon.phone}<span>Call <a href="tel:${SITE.tel}">${SITE.phoneDisplay}</a> (admissions)</span></li>
<li>${icon.whatsapp}<span><a href="${SITE.whatsapp}" rel="noopener">Chat on WhatsApp</a></span></li>
<li>${icon.mail}<span><a href="mailto:${SITE.email}">${SITE.email}</a></span></li>
</ul>
</div>
${enquiryForm()}
</div>
</section>`;

const home = {
  path: '',
  title: `Girls' Boarding School in Dehradun | Ecole Globale, Admissions ${Y}`,
  description: `Ecole Globale International Girls' School is a residential girls' school in Dehradun with CBSE and Cambridge curricula, Grades IV to XII. Admissions ${Y} open.`,
  h1: 'Home',
  hero: { name: 'inner-page-hero-img', ar: '16:9', mobileAr: '4:5' },
  faq: homeFaq,
  body: `<section class="hero" aria-labelledby="hero-h">
${heroPicture('inner-page-hero-img', 'Aerial view of the Ecole Globale campus in the Doon Valley with the Himalayas behind', '16:9', '4:5')}
<div class="wrap hero-in">
<p class="eyebrow">Ecole Globale International Girls' School</p>
<h1 id="hero-h">The girls' boarding school in Dehradun where every girl is known</h1>
<p class="lead">An all-girls residential school in the Doon Valley, offering CBSE and Cambridge International from Grade IV to XII, with a safe campus, six caring boarding houses and sport for every student.</p>
<div class="hero-actions">
<a class="btn btn-light" href="#enquire">Enquire for admissions ${Y}</a>
<a class="btn btn-outline-light" href="tel:${SITE.tel}">${icon.phone}<span>Call ${SITE.phoneDisplay}</span></a>
</div>
</div>
</section>
<section class="facts" aria-label="Key facts">
<ul>
<li><strong>Grades IV to XII</strong><span>Girls only, fully residential</span></li>
<li><strong>CBSE and Cambridge</strong><span>IGCSE, AS and A Level from Grade IX</span></li>
<li><strong>6 boarding houses</strong><span>About 65 girls each, staffed 24/7</span></li>
<li><strong>14 sports</strong><span>Olympic-size pool, shooting range, riding</span></li>
</ul>
</section>

<section class="section" aria-labelledby="about-h">
<div class="wrap split">
<div>
<p class="eyebrow">About the school</p>
<h2 id="about-h">A school in Dehradun built around girls</h2>
<p>Ecole Globale International Girls' School is one of India's leading all-girls residential schools, set amid the green Doon Valley on the outskirts of Dehradun, Uttarakhand. Away from the distractions of the city, the campus pairs tree-lined walks, a lake and quiet study spaces with technology-rich classrooms and a fully Wi-Fi-enabled campus.</p>
<p>Our students, the <em>Ecoliers</em>, grow through rigorous academics, sport, the arts and leadership, with the personal attention that only a close boarding community can give.</p>
<ul class="checks">
<li>CBSE and Cambridge International (IGCSE, AS and A Level) under one roof</li>
<li>Boarding houses run by women staff, with a counsellor on campus</li>
<li>Alumnae at LSE, Toronto, Melbourne, Manchester and leading Indian universities</li>
</ul>
<a class="btn btn-primary" href="${href('about-us/about-school')}">More about Ecole Globale ${icon.arrow}</a>
</div>
${img('ecole-globale-international-girls-school', { alt: 'The main school building of Ecole Globale, surrounded by gardens and palm trees', w: 620, ar: '4:3', sizes: '(max-width: 860px) calc(100vw - 40px), 560px' })}
</div>
</section>

<section class="section section-alt" aria-labelledby="why-h">
<div class="wrap">
<div class="section-head">
<p class="eyebrow">Why parents choose Ecole</p>
<h2 id="why-h">Everything a boarding school should be</h2>
<p>Strong academics, real safety and genuine care, on one campus in Dehradun.</p>
</div>
<div class="grid grid-3">
${pillars
  .map(
    ([n, t, p, link, cta, alt]) => `<article class="card">
${img(n, { alt, w: 400, ar: '3:2', sizes: '(max-width: 620px) 100vw, (max-width: 960px) 50vw, 380px' })}
<div class="card-body"><h3>${t}</h3><p>${p}</p><a class="text-link" href="${href(link)}">${cta}${icon.arrow}</a></div>
</article>`,
  )
  .join('\n')}
</div>
</div>
</section>

<section class="section" aria-labelledby="life-h">
<div class="wrap">
<div class="section-head">
<p class="eyebrow">Student life</p>
<h2 id="life-h">Life at Ecole Globale</h2>
<p>Mornings start with fitness, afternoons with clubs and coaching, and weekends with house events, trips and celebrations.</p>
</div>
<div class="tiles">
${tiles.map(([n, t, link, alt]) => `<a class="tile" href="${href(link)}">${img(n, { alt, w: 260, ar: '4:5', sizes: '(max-width: 960px) 50vw, 230px' })}<span>${t}</span></a>`).join('\n')}
</div>
</div>
</section>

<section class="section dark" aria-labelledby="film-h">
<div class="wrap split">
<div>
<p class="eyebrow">Campus film</p>
<h2 id="film-h">See a day on campus in under a minute</h2>
<p>From morning assembly to evening sport, take a short look at classrooms, boarding houses and the grounds. The video only downloads when you press play, so the page stays fast on mobile data.</p>
<a class="btn btn-light" href="#enquire">Book a real campus tour</a>
</div>
<div class="film">
<button type="button" data-video="${cld('campus-film', 720).replace('f_auto,q_auto', 'q_auto,vc_auto')}" aria-label="Play the Ecole Globale campus film">
${img('hero-slider-3', { alt: '', w: 360, ar: '9:16', sizes: '360px' })}
<span class="play">${icon.play}</span>
</button>
</div>
</div>
</section>

<section class="section" aria-labelledby="quotes-h">
<div class="wrap">
<div class="section-head">
<p class="eyebrow">Testimonials</p>
<h2 id="quotes-h">What parents, alumnae and staff say</h2>
</div>
<ul class="quotes" tabindex="0" aria-label="Testimonials, scroll sideways for more">
${quotes
  .map(
    ([n, who, role, q]) => `<li><figure class="quote"><blockquote><p>&ldquo;${esc(q)}&rdquo;</p></blockquote>
<figcaption>${img(n, { alt: '', w: 56, ar: '1:1', sizes: '56px' })}<span><cite>${who}</cite>${role}</span></figcaption></figure></li>`,
  )
  .join('\n')}
</ul>
</div>
</section>

<section class="section section-alt" aria-labelledby="uni-h">
<div class="wrap">
<div class="section-head">
<p class="eyebrow">Placements</p>
<h2 id="uni-h">Where our graduates go next</h2>
<p>Ecole Globale alumnae have gone on to universities in the UK, Canada, Australia and India.</p>
</div>
${logoList(universities)}
<h3 class="sub-h" style="margin-top:48px">Affiliations and memberships</h3>
${logoList(affiliations)}
</div>
</section>

<section class="section" aria-labelledby="press-h">
<div class="wrap">
<div class="section-head">
<p class="eyebrow">In the news</p>
<h2 id="press-h">Updates and press coverage</h2>
</div>
<div class="grid grid-4">
${press.map(([n, t, p]) => `<article class="card press">${img(n, { alt: `Newspaper article: ${t}`, w: 300, ar: '3:4', sizes: '(max-width: 620px) 100vw, (max-width: 960px) 50vw, 280px' })}<div class="card-body"><h3>${t}</h3><p>${p}</p></div></article>`).join('\n')}
</div>
</div>
</section>

<section class="section section-alt" aria-labelledby="faq-h">
<div class="wrap">
<div class="section-head">
<p class="eyebrow">Admissions FAQ</p>
<h2 id="faq-h">Questions parents ask us</h2>
</div>
${faqHtml(homeFaq)}
</div>
</section>

${enquireBand()}`,
};

// ---------------------------------------------------------------- inner page template
function inner(p) {
  const related = (p.related ?? []).map((r) => `<li><a href="${href(r)}">${esc(allLinks[r])}</a></li>`).join('');
  return {
    ...p,
    body: `<section class="page-hero" aria-labelledby="page-h">
${heroPicture(p.hero.name, p.hero.alt, p.hero.ar, p.hero.mobileAr)}
<div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="${href('')}">Home</a></li><li><span aria-current="page">${esc(p.crumb ?? p.h1)}</span></li></ol></nav>
<h1 id="page-h">${p.h1}</h1>
</div>
</section>
<div class="section">
<div class="wrap page-grid">
<article class="prose">
${p.lead ? `<p class="lead">${p.lead}</p>` : ''}
${p.content}
${p.faq ? `<h2>Frequently asked questions</h2>${faqHtml(p.faq)}` : ''}
</article>
<aside class="aside" aria-label="Admissions enquiry">
<div class="aside-box" id="enquire"><h2>Enquire for ${Y}</h2><p>Leave your number and the admissions office will call you back.</p>${enquiryForm('-aside')}</div>
${related ? `<div class="aside-box"><h2>Related pages</h2><ul class="related">${related}</ul></div>` : ''}
</aside>
</div>
</div>`,
  };
}
const H = (name, alt, ar = '3:1', mobileAr = '4:3') => ({ name, alt, ar, mobileAr });
const fig = (name, alt, caption) =>
  `<figure>${img(name, { alt, w: 760, ar: '16:9', sizes: '(max-width: 960px) 100vw, 720px' })}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;

// ---------------------------------------------------------------- inner pages
const aboutSchool = inner({
  path: 'about-us/about-school',
  title: "About Ecole Globale | All-Girls Residential School in Dehradun",
  description: "Discover Ecole Globale International Girls' School: an all-girls residential school in Dehradun's Doon Valley known for academics, care and holistic growth.",
  h1: 'About Ecole Globale International Girls\' School',
  crumb: 'About the School',
  hero: H('ecole-globale-international-girls-school', 'The main building of Ecole Globale International Girls\' School in Dehradun'),
  lead: "Ecole Globale International Girls' School is India's leading all-girls residential school, nestled in the Doon Valley near Dehradun, where the grandeur of nature meets the pursuit of excellence.",
  content: `<p>Far removed from the clamour of everyday life, the campus is a sanctuary of serenity and purpose, dedicated to nurturing girls through transformative educational experiences within a vibrant and diverse learning community.</p>
<h2>A campus in the Doon Valley</h2>
<p>A majestic statue of the Buddha welcomes every visitor, setting the tone for a campus where tranquillity and aspiration coexist. Verdant landscapes, tree-lined boulevards, the gentle murmur of the lake and birdsong create an atmosphere of rare calm, complemented by world-class infrastructure, a fully Wi-Fi-enabled campus, technology-rich classrooms and forward-looking teaching.</p>
${fig('inner-page-hero-img', 'Aerial view of the green Ecole Globale campus with the Himalayan foothills', 'The campus sits in the Doon Valley, with the Himalayan foothills behind.')}
<h2>Excellence with individual care</h2>
<p>Consistently ranked among India's premier all-girls residential schools, Ecole Globale is distinguished by its progressive vision and commitment to educational excellence. Academic rigour is interwoven with creativity, leadership, innovation and holistic development, so that every student is challenged, inspired and supported with genuine warmth.</p>
<h2>The Ecoliers</h2>
<p>Affectionately known as <em>Ecoliers</em>, our students are part of a thriving community where joyful learning, meaningful relationships and limitless opportunities shape confident, compassionate and discerning young women. They leave Ecole not merely prepared for the future, but ready to shape it with purpose, integrity and grace.</p>
<h2>At a glance</h2>
<ul class="checks">
<li>Girls only, fully residential, Grades IV to XII</li>
<li>CBSE (Classes IV to XII) and Cambridge International (IGCSE, AS and A Level)</li>
<li>Six boarding houses with women-led pastoral teams</li>
<li>Location: Village Horawalla, Chakrata Road, near Sahaspur, Dehradun 248197</li>
</ul>`,
  related: ['about-us/vision-mission', 'pastoral-care/overview', 'admission/admission-procedure'],
});

const vision = inner({
  path: 'about-us/vision-mission',
  title: 'Vision and Mission | Ecole Globale Girls\' School, Dehradun',
  description: "Ecole Globale's vision is to empower girls to discover their intellectual, creative and physical potential. Read our mission and educational philosophy.",
  h1: 'Our vision and mission',
  crumb: 'Vision & Mission',
  hero: H('convocation-image-1', 'Graduating students celebrating at the Ecole Globale convocation'),
  lead: 'Vision: to empower girls to discover their intellectual, creative and physical potential, and to embrace the 21st century.',
  content: `<h2>Mission</h2>
<p>To create an environment that is conducive to learning, develops skills and hones the innate talents of our students, making innovative use of technology to support independent learning inside the classroom and beyond its four walls.</p>
<h2>Confidence, grace and equanimity</h2>
<p>The challenges of the 21st century are unique. At Ecole Globale we nurture girls to conduct themselves with confidence, grace and equanimity. Courseware is tailored to each child, so that inclusion is practised in the most equitable way. Our idea of excellence reaches beyond academics, to the sports field, debate halls, conferences, community service and the performing arts, and above all to becoming people with a good conscience and high emotional intelligence.</p>
<h2>Room for creativity</h2>
<p>Creativity is discovered by setting aside mental blocks and giving young minds the freedom to think differently. Equal emphasis is given to the performing arts, where girls own the stage and the canvas in their own stride.</p>
${fig('creative-pursuits-768x1024', 'A student dancer performing in a flowing costume under stage lights')}
<h2>A healthy body and mind</h2>
<p>Physical development goes hand in hand with the development of the mind, through sport and through the healthy daily routine of campus life.</p>`,
  related: ['about-us/about-school', 'activities-clubs', 'student-life/athletic-excellence'],
});

const procedure = inner({
  path: 'admission/admission-procedure',
  title: `Admission Procedure ${Y} | Ecole Globale Girls' School, Dehradun`,
  description: `How to apply to Ecole Globale, Dehradun for ${Y}: registration, documents needed, the entrance assessment and interaction, for Grades IV to XII.`,
  h1: `Admission procedure ${Y}`,
  crumb: 'Admission Procedure',
  hero: H('featured-2-768x1024', 'Two smiling students in school blazers holding books in the library', '3:1', '4:3'),
  lead: "Ecole Globale International Girls' School offers admission from Grade IV to XII. The process has three steps: registration, assessment and an interaction with the family.",
  content: `<h2>Step 1: Registration</h2>
<p>Begin by filling in the registration form and paying the registration fee (INR 25,000 for Indian and SAARC students, USD 750 for international students). Please include:</p>
<ul class="checks">
<li>Copy of the birth certificate</li>
<li>Two recent passport-size colour photographs of the candidate</li>
<li>Copy of the Aadhaar card</li>
<li>Copy of the latest examination progress report</li>
</ul>
<h2>Step 2: Assessment</h2>
<p>After registration, every candidate is assessed in <strong>English, Science and Mathematics</strong>.</p>
<h2>Step 3: Interaction</h2>
<p>The assessment is followed by an interaction with the family. It helps the admissions committee understand the family's expectations and the candidate's potential, aptitude, personality, sporting, artistic and creative abilities.</p>
<h2>Offers</h2>
<p>Results are based on merit, and seats are offered in order of merit, subject to the conditions set by the admissions committee.</p>
<p class="note"><strong>Please note:</strong> if a candidate does not attend the assessment or interaction, the registration lapses and the fee is forfeited. In genuine cases, the committee may at its discretion hold another test. The registration fee is non-refundable and does not guarantee admission.</p>`,
  faq: [
    ['Is the registration fee refundable?', 'No. The registration fee is non-refundable and does not guarantee admission.'],
    ['Which subjects are in the entrance assessment?', 'Candidates are assessed in English, Science and Mathematics, followed by an interaction with the family.'],
    ['Can my daughter join the Cambridge pathway?', 'Yes. Students on the CBSE track can move to the Cambridge International pathway before Grade IX begins, subject to the school\'s academic guidelines.'],
  ],
  related: ['admission/fees-structure', 'academic/about-cbse-programme', 'academic/about-cie-programme'],
});

const rows = (r) => r.map(([a, b]) => `<tr><th scope="row">${a}</th><td class="num">${b}</td></tr>`).join('');
const fees = inner({
  path: 'admission/fees-structure',
  title: `Fee Structure ${Y} | Ecole Globale Boarding School, Dehradun`,
  description: `Ecole Globale ${Y} fees: registration, admission, school, boarding and imprest fees for Indian, SAARC and international students, plus IGCSE fees.`,
  h1: `Fee structure ${Y}`,
  crumb: 'Fee Structure',
  hero: H('pastoral-care-1', 'Students gathered on the balconies of the Ecole Globale academic block'),
  lead: 'Fees for Indian and SAARC students are in Indian rupees and are paid in two terms. Fees for international students are in US dollars and are paid annually.',
  content: `<h2>Indian and SAARC students (INR)</h2>
<div class="table-wrap"><table><caption>One-time fees</caption><thead><tr><th scope="col">Fee</th><th scope="col" class="num">INR</th></tr></thead><tbody>
${rows([['Registration fee', '25,000'], ['Admission fee', '1,00,000'], ['Caution deposit (refundable)', '1,00,000']])}
</tbody></table></div>
<div class="table-wrap"><table><caption>Per term: Term 1 (April to September) and Term 2 (October to March)</caption><thead><tr><th scope="col">Fee</th><th scope="col" class="num">INR per term</th></tr></thead><tbody>
${rows([['School fee', '2,51,835'], ['Boarding fee', '3,11,535'], ['Imprest account', '90,000']])}
</tbody></table></div>
<p>Cambridge IGCSE (CIE) fee: INR 64,500 per term.</p>
<h2>International students (USD)</h2>
<div class="table-wrap"><table><caption>One-time fees</caption><thead><tr><th scope="col">Fee</th><th scope="col" class="num">USD</th></tr></thead><tbody>
${rows([['Registration fee', '750'], ['Admission fee', '2,000'], ['Caution deposit (refundable)', '2,500']])}
</tbody></table></div>
<div class="table-wrap"><table><caption>Annual term (April to March)</caption><thead><tr><th scope="col">Fee</th><th scope="col" class="num">USD per year</th></tr></thead><tbody>
${rows([['School fee', '11,602'], ['Boarding fee', '8,923'], ['Imprest account', '1,800']])}
</tbody></table></div>
<p>Cambridge IGCSE (CIE) fee: USD 1,720.</p>
<h2>What the imprest deposit covers</h2>
<p>The imprest deposit is an advance against personal expenses and is topped up when needed. Indian students keep INR 90,000 (minimum balance INR 15,000); international students keep USD 1,800 (minimum balance USD 400). It covers items such as:</p>
<ul class="pill-list">${['Uniforms', 'Books and stationery', 'Art and craft materials', 'Clubs and hobbies', 'Extra coaching', 'French classes', 'MUN and IAYP', 'Counselling', 'Workshops', 'Tennis and outside sports', 'Outings and trips', 'IT', 'House parties', 'Toiletries', 'Dry-cleaning', 'Pocket money and tuck shop', 'Escorted travel']
    .map((x) => `<li>${x}</li>`)
    .join('')}</ul>`,
  related: ['admission/admission-procedure', 'academic/about-cie-programme', 'pastoral-care/overview'],
});

const cbse = inner({
  path: 'academic/about-cbse-programme',
  title: 'CBSE Boarding School for Girls in Dehradun | Ecole Globale',
  description: 'Ecole Globale offers the CBSE curriculum from Class IV to XII, with a dedicated CBSE coordinator, specialist faculty and strong preparation for entrance exams.',
  h1: 'CBSE programme, Classes IV to XII',
  crumb: 'CBSE Programme',
  hero: H('academic-excellence', 'Two students carrying out a chemistry experiment in the laboratory', '3:1', '4:3'),
  lead: "Ecole Globale offers the CBSE curriculum from Class IV to XII. As India's national school board, CBSE is recognised by universities across the country, and its curriculum builds strong concepts, analytical thinking and problem-solving.",
  content: `<h2>One track or two</h2>
<p>Students join the school on the CBSE track and many stay on it through Class XII. Those who would rather move to an international curriculum can transfer to the <a href="${href('academic/about-cie-programme')}">Cambridge pathway</a> before Class IX begins, subject to the school's academic guidelines.</p>
<h2>Aligned with the Board</h2>
<p>We follow the framework CBSE prescribes, and our teaching, assessment and evaluation stay aligned with the Board's current policies. A dedicated CBSE Coordinator oversees this on the ground, so classroom practice keeps pace as the Board's standards evolve.</p>
<h2>Concepts, not just facts</h2>
<p>CBSE leans on conceptual understanding and interdisciplinary learning. Students learn to reason, question and communicate clearly across languages, mathematics, the sciences and the social sciences.</p>
${fig('activities-clubs-5', 'A student speaking at a podium during a school debate')}
<h2>Ready for entrance examinations</h2>
<p>The curriculum lines up well with India's major undergraduate entrance exams in engineering, medicine, law and other professional routes. Students arrive at those exams with the subject grounding and discipline they need.</p>
<h2>Teaching that knows each student</h2>
<p>Our faculty bring real subject expertise, with regular assessment, honest feedback and academic support aimed at helping each student reach her potential. Parents who would like more detail are welcome to contact the Admissions Office.</p>`,
  related: ['academic/about-cie-programme', 'admission/admission-procedure', 'admission/fees-structure'],
});

const subjects = [
  ['Languages', ['First Language English', 'English as a Second Language', 'Hindi', 'French', 'Spanish']],
  ['Humanities', ['History', 'Geography', 'Economics']],
  ['Sciences', ['Physics', 'Chemistry', 'Biology', 'Environmental Management']],
  ['Mathematics', ['Mathematics (Core and Extended)']],
  ['Creative and vocational', ['ICT', 'Art & Design', 'Business Studies', 'Accounting']],
];
const cie = inner({
  path: 'academic/about-cie-programme',
  title: 'Cambridge IGCSE and A Level School in Dehradun | Ecole Globale',
  description: 'Study Cambridge IGCSE (Grades IX-X) and AS and A Levels (Grades XI-XII) at Ecole Globale, Dehradun. See subjects, assessment and university recognition.',
  h1: 'Cambridge International: IGCSE, AS and A Level',
  crumb: 'Cambridge International',
  hero: H('internationalism-2', 'Ecole Globale students on an educational trip outside a castle in Milan'),
  lead: 'The Cambridge International curriculum is academically demanding and global in outlook. It teaches students to question, explore and engage with the world rather than just absorb information.',
  content: `<p>Cambridge programmes run in more than 10,000 schools in over 160 countries, and Cambridge qualifications open doors at leading universities in the UK, US, Canada, Australia, Singapore, Germany, the Netherlands and beyond. They pair subject depth with critical thinking, independent research, collaboration and clear communication.</p>
<h2>Cambridge IGCSE (Grades IX and X)</h2>
<p>From Grade IX, students choose between the CBSE and Cambridge pathways. The two-year IGCSE programme, one of the most widely recognised qualifications for 14 to 16 year olds, balances rigour with room for intellectual exploration.</p>
<div class="table-wrap"><table><caption>IGCSE subjects offered</caption><thead><tr><th scope="col">Group</th><th scope="col">Subjects</th></tr></thead><tbody>
${subjects.map(([g, s], i) => `<tr><th scope="row">${i + 1}. ${g}</th><td>${s.join(', ')}</td></tr>`).join('')}
</tbody></table></div>
<p>Assessment takes place at the end of the two years, usually in the February/March series, through written papers, oral assessment, coursework or practicals depending on the subject. Results are graded A* to G.</p>
<h2>Cambridge International AS and A Level (Grades XI and XII)</h2>
<p>AS and A Levels build on IGCSE and correspond roughly to Grades XI and XII. The AS Level covers about half of a full A Level and is usually completed in one year; the full A Level takes two years and prepares students thoroughly for university.</p>
${fig('internationalism-1', 'Ecole Globale students on a study tour at St Peter\'s Square, Rome', 'Students on the annual educational tour to Italy and Switzerland.')}
<h2>Part of a holistic education</h2>
<p>At Ecole, the Cambridge pathway sits alongside the school's wider approach to holistic education, building academic strength, independent thought and an international mindset.</p>`,
  related: ['academic/about-cbse-programme', 'admission/fees-structure', 'admission/admission-procedure'],
});

const sportsList = ['Shooting', 'Basketball', 'Badminton', 'Swimming', 'Football', 'Martial arts', 'Squash', 'Pickleball', 'Athletics', 'Lawn tennis', 'Table tennis', 'Equestrian', 'Yoga', 'Zumba'];
const sports = inner({
  path: 'student-life/athletic-excellence',
  title: 'Sports School for Girls in Dehradun | Athletics at Ecole Globale',
  description: 'At Ecole Globale every girl plays two sports a year, coached on an Olympic-size pool, shooting range, squash and tennis courts and five playing fields.',
  h1: 'Athletic excellence',
  crumb: 'Sports & Athletics',
  hero: H('athletic-excellence-1', 'Students sprinting on the grass athletics track at sports day'),
  lead: "At Ecole Globale, sport isn't an extracurricular add-on: it is a compulsory part of school life, because the confidence, resilience and teamwork it builds matter as much as anything taught in a classroom.",
  content: `<h2>Facilities</h2>
<p>Across a large campus, students train in an <strong>Olympic-size swimming pool</strong>, a well-equipped <strong>shooting range</strong>, squash courts, basketball and tennis courts, football grounds, table tennis facilities, yoga and martial arts spaces and five large playing fields, with expert coaches for each.</p>
${fig('ecole-globale-sports-4', 'The covered Olympic-size swimming pool at Ecole Globale')}
<h2>How training works</h2>
<p>Mornings start with structured fitness work for stamina, agility and strength; evenings bring focused coaching. Every Ecolier picks two sports a year and follows a training plan under experienced coaches, so progress is steady rather than accidental.</p>
<h2>Sports offered</h2>
<ul class="pill-list">${sportsList.map((s) => `<li>${s}</li>`).join('')}</ul>
<h2>Competition and results</h2>
<p>Inter-house tournaments, inter-school fixtures across India and a trophy case of district, state, zonal and national wins. Ecole Globale athletes have competed at district, state, national and international level, including at the Dana Cup in Denmark.</p>
${fig('horse-riding', 'A student in riding gear jumping a fence on horseback')}
<p>Beyond the physical, students sharpen strategic thinking through chess, while adventure sports add another layer of teamwork and courage. At Ecole Globale, sport was never really about the medals: it is about character and well-being that last well past the playing field.</p>`,
  related: ['activities-clubs', 'pastoral-care/overview', 'student-life/safety-well-being'],
});

const clubs = ['Music', 'Dance', 'Culinary arts', 'Poetry', 'Pottery', 'Fashion design', 'Photography', 'Environment club', 'Social service', 'Model United Nations (MUN)', 'Debate', 'Entrepreneurship', 'Book club', 'Multimedia', 'Needlework'];
const activities = inner({
  path: 'activities-clubs',
  title: 'Activities and Clubs | Ecole Globale Girls\' School, Dehradun',
  description: 'From music, dance and pottery to MUN, debate and entrepreneurship: explore the 15 clubs and hobbies open to every girl at Ecole Globale, Dehradun.',
  h1: 'Activities and clubs',
  crumb: 'Activities & Clubs',
  hero: H('activities-clubs-6', 'Students in chef hats presenting the dishes they made in the culinary arts club'),
  lead: "At Ecole Globale, education doesn't stop at the classroom door. Some of the most valuable lessons come from chasing a passion, working with friends or discovering a talent you didn't know you had.",
  content: `<p>Our co-curricular programme supports the whole child, encouraging curiosity, creativity, confidence and leadership through sessions planned and led by experienced educators.</p>
<h2>Clubs and hobbies</h2>
<ul class="pill-list">${clubs.map((c) => `<li>${c}</li>`).join('')}</ul>
${fig('activities-clubs-3', 'Students performing Indian classical music on stage with harmonium and tabla')}
<h2>A place for every girl</h2>
<p>There is room here for the girl who loves music and dance, the one drawn to debate and poetry, the one sketching a fashion design or behind a camera, the one happiest in the kitchen or pitching a business idea, and the one who cares most about the environment or her community.</p>
<h2>How students choose</h2>
<p>Each year opens with an orientation on every club, so choices are informed rather than random. Clubs become the places where friendships form, talent gets noticed and confidence builds over the year.</p>
<h2>Showcases</h2>
<p>Students present their work at inter-house competitions, inter-school events, exhibitions and performances, culminating on <strong>Founder's Day</strong>, the school's biggest celebration of creativity and growth.</p>
${fig('the-women-we-ve-shaped-400x300', 'Dancers performing on a brightly lit stage during the Founder\'s Day celebration')}`,
  related: ['student-life/athletic-excellence', 'about-us/vision-mission', 'pastoral-care/overview'],
});

const safety = inner({
  path: 'student-life/safety-well-being',
  title: 'Student Safety at Our Dehradun Boarding School | Ecole Globale',
  description: 'How Ecole Globale keeps girls safe: walled campus, 24/7 security, CCTV, female-only boarding staff, supervised trips and a behavioural counsellor.',
  h1: 'Safety and well-being',
  crumb: 'Safety & Well-Being',
  hero: H('safety-wellbeing', 'Senior students in blazers standing together on campus', '3:1', '4:3'),
  lead: "At Ecole Globale International Girls' School, safety is more than a system: it is a promise to every family.",
  content: `<h2>A secure campus</h2>
<ul class="checks">
<li>Eight-foot boundary wall reinforced with concertina fencing</li>
<li>Trained male and female security personnel around the clock</li>
<li>Strictly regulated entry: every visitor shows valid identification</li>
<li>Visitors, including parents, are welcomed only up to the Clock Tower</li>
<li>After academic hours, student movement beyond that point only with an authorised female staff member</li>
<li>CCTV surveillance across the campus and digital access control</li>
</ul>
<h2>Supervision in every activity</h2>
<p>Whether studying in evening classes, working in the IT lab or rehearsing for a performance, students are always supervised by teachers. On off-campus trips, security personnel and medical staff travel with students and teachers.</p>
<h2>Safe boarding houses</h2>
<p>In the boarding houses, a pastoral team with lady guards and Aya Didis provides security during day and night shifts, with regular round checks, visits by women faculty and night patrols. Fire exits are in place for any emergency. No male staff enter the hostel premises, and repair work happens only during study hours.</p>
${fig('pastoral-care-2', 'A bright, well-kept common room inside a boarding house')}
<h2>Emotional security</h2>
<p>The pastoral team, behavioural counsellor and medical staff work closely together so that every girl thrives, grows in confidence and feels she belongs. Regular cybersecurity workshops help students stay safe online too.</p>`,
  related: ['pastoral-care/overview', 'about-us/about-school', 'admission/admission-procedure'],
});

const pastoral = inner({
  path: 'pastoral-care/overview',
  title: 'Pastoral Care and Boarding Houses | Ecole Globale, Dehradun',
  description: 'Six boarding houses of about 65 girls, each with a housemistress, house mother, matron and Sahayikas. How pastoral care works at Ecole Globale, Dehradun.',
  h1: 'Pastoral care and boarding houses',
  crumb: 'Pastoral Care',
  hero: H('pastoral-care-2', 'A boarding house common room with a spiral staircase'),
  lead: 'Pastoral care at Ecole Globale follows the principle of <em>in loco parentis</em> and the belief that no child is left behind.',
  content: `<h2>Six boarding houses</h2>
<p>There are six boarding houses with about 65 students in each. One house is for younger students in Grades IV to VII; the five senior houses are for Grades VIII to XII. Here girls make lifelong friends.</p>
<h2>Who looks after your daughter</h2>
<p>Every house has its own pastoral team, on duty around the clock:</p>
<ul class="checks">
<li>Head of Pastoral Care</li>
<li>Housemistress and House Mother</li>
<li>Matron and three Sahayikas</li>
<li>House tutors, and senior Ecoliers who mentor younger students</li>
<li>The School Counsellor, for deeper emotional or psychological support</li>
</ul>
<p>This layered framework means each child receives personal attention, and academic, emotional and social concerns are handled with empathy and speed.</p>
${fig('pastoral-care', 'House captains in sashes marching at the school investiture ceremony')}
<h2>Life skills</h2>
<p>All six houses share common values and routines, yet each has its own character. Living in a boarding community teaches girls to balance shared responsibility with independence: to organise themselves, keep their word and manage their time.</p>
<h2>Partnership with parents</h2>
<p>Regular communication with parents ensures every student gets the right support. Our culture of dialogue, trust and teamwork is why we call ours a happy school, where each girl grows up happy, kind and confident.</p>`,
  related: ['student-life/safety-well-being', 'admission/fees-structure', 'activities-clubs'],
});

const notFound = {
  path: '404',
  noindex: true,
  title: 'Page not found | Ecole Globale International Girls\' School',
  description: 'The page you were looking for could not be found. Explore admissions, academics and student life at Ecole Globale, Dehradun.',
  h1: 'Page not found',
  body: `<section class="section"><div class="wrap prose">
<p class="eyebrow">Error 404</p>
<h1>We couldn't find that page</h1>
<p class="lead">The link may be old or mistyped. These pages might help:</p>
<ul class="related">${NAV.flatMap((g) => g.items).map(([t, p]) => `<li><a href="${href(p)}">${esc(t)}</a></li>`).join('')}</ul>
<p style="margin-top:24px"><a class="btn btn-primary" href="${href('')}">Go to the home page</a></p>
</div></section>`,
};

export const PAGES = [home, aboutSchool, vision, procedure, fees, cbse, cie, sports, activities, safety, pastoral];
export const NOT_FOUND = notFound;
