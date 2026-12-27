import { prompts } from '../../prompts';
import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Prompt as UX: kehote ==käyttö\u00adkokemuksena==',
  subtitle:
    'Miksi ihmisen tarkoituksen jäsentäminen tekoälylle vaatii täsmälleen samaa kurinalaisuutta kuin käyttöliittymäarkkitehtuuri.',
  roles: ['Intent-UX', 'Kehotearkkitehtuuri', 'Suunnittelumenetelmät'],
  facts: [
    { icon: 'edit_document', label: 'Osa-alue', value: 'Keskustelullinen UX ja Intent-UX' },
    { icon: 'psychology', label: 'Rooli', value: 'UX-tutkija ja strategi' },
    { icon: 'architecture', label: 'Malli', value: '5 pilarin kehotearkkitehtuuri' },
    { icon: 'auto_awesome', label: 'Kirjasto', value: `${prompts.length} dokumentoitua kehotetta` },
  ],
  actions: {
    prototype: 'Kokeile vertailua',
  },
  chapters: [
    {
      key: 'mapping',
      title: 'Klassisen UX:n ja kehotearkkitehtuurin yhteys',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Kehotesuunnittelu nähdään usein väliaikaisena kikkojen kokoelmana. Tämä tutkimus osoittaa, että hyvä kehote on ==puhdasta UX-arkkitehtuuria==: informaatiohierarkiaa, reunaehtojen rajausta ja virhetilanteiden hallintaa.',
            'Jokaisella tutulla UX-työn osa-alueella on vastineensa kehotteessa. Viimeisen sarakkeen rivit ovat Kehotelaboratorion malleista, ja ne ovat englanniksi kuten laboratoriossakin.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Sama työ, eri materiaali',
          columns: ['UX-työssä', 'Kehotteessa', 'Rivi laboratoriosta'],
          rows: [
            {
              header: 'Käyttäjätutkimus',
              cells: [
                'Toimialan ja persoonan konteksti',
                '”Adopt the perspective of a Skeptical Senior Portfolio Manager under intense time pressure.”',
              ],
            },
            {
              header: 'Informaatio\u00adarkkitehtuuri',
              cells: ['Rakenteen ja hierarkian lohkot', '”Define four strict surface tiers”'],
            },
            {
              header: 'UX-mikrotekstit',
              cells: ['Selkeät rajat ja sävy', '”Hard guardrail: Zero unsanctioned external messages.”'],
            },
            {
              header: 'Käytettävyystestaus',
              cells: [
                'Haastava arviointikierros',
                '”Propose 3 falsifiable usability test tasks that would prove or disprove genuine user trust within 10 minutes.”',
              ],
            },
          ],
        },
      ],
    },
    {
      key: 'examples',
      title: 'Kaksi pyyntöä, kumpikin kahdesti kirjoitettuna',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Pyynnön voi kirjoittaa toiveena tai määrittelynä. Tässä on molemmat versiot kahdesta tavallisesta tutkimus- ja suunnittelutehtävästä sekä se, missä väljä versio menee vikaan. Kehotteet ovat englanniksi.',
          ],
        },
        { type: 'heading', text: 'Käyttöliittymän kritiikki' },
        {
          type: 'compare',
          before: {
            label: 'Jäsentämätön kehote',
            title: 'Critique this checkout screen and tell me how to improve the UX.',
            text: '**Missä menee vikaan:** Tuloksena on yleisiä pintaneuvoja (”suurenna painiketta, lisää luottamusmerkkejä”), jotka eivät huomioi lainkaan konversiolukuja, WCAG-sääntöjä tai alustan käytäntöjä.',
          },
          after: {
            label: 'UX-jäsennetty määrittely',
            title: 'Sama pyyntö, jossa on rooli, konteksti, reunaehdot ja vastauksen rakenne',
            text: '**Lopputulos:** Tuloksena on tärkeysjärjestykseen laitettuja kehitystehtäviä, joissa on tarkat muutokset kontrastiin, kohdistusjärjestykseen ja mikroteksteihin.',
          },
        },
        {
          type: 'code',
          language: 'UX-jäsennetty määrittely',
          code: `Role: Principal Accessibility & Checkout Conversion Architect
Context: B2B SaaS annual plan upgrade flow (Desktop + Mobile Safari)
Constraints: Must preserve legal VAT disclosure & pass WCAG 2.2 AA (4.5:1 text, 3:1 UI)
Output Schema:
  1. Cognitive Load Bottlenecks (ranked by drop-off severity)
  2. Keyboard & Focus-Order Risks
  3. Concrete Copy & Layout Diffs (Before -> After)`,
        },
        { type: 'heading', text: 'Käyttäjähaastattelujen yhteenveto' },
        {
          type: 'compare',
          before: {
            label: 'Jäsentämätön kehote',
            title: 'Summarize these 8 user interview transcripts into key takeaways.',
            text: '**Missä menee vikaan:** Silottaa poikkeavat reunatapaukset pois, keksii keskiarvotunnelman ja irrottaa havainnot osallistujien tarkistettavista lainauksista.',
          },
          after: {
            label: 'UX-jäsennetty määrittely',
            title: 'Sama pyyntö, jossa on rooli, ehdoton raja, tehtävä ja vastauksen rakenne',
            text: '**Lopputulos:** Säilyttää myös oletusta vastaan puhuvan näytön ja pitää jokaisen väitteen jäljitettävissä osallistujien alkuperäisiin sanoihin.',
          },
        },
        {
          type: 'code',
          language: 'UX-jäsennetty määrittely',
          code: `Role: Lead Qualitative UX Researcher
Guardrail: NEVER generalize a claim without attaching [Participant ID + Timestamp]
Task: Cluster 8 transcripts into Jobs-to-be-Done tensions
Output Schema:
  - Tension Statement
  - Supporting Verbatim Quotes (min 2)
  - Contradicting / Disconfirming Evidence
  - Falsifiable Product Hypothesis`,
        },
      ],
    },
    {
      key: 'parts',
      title: 'Kehotteen viisi osaa',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Tässä tutkimuksessa kehote puretaan viiteen osaan. Jokainen vastaa kysymykseen, johon tekoäly muuten vastaisi arvaamalla. Esimerkit ovat yllä olevista kehotteista ja laboratoriosta.',
          ],
        },
        {
          type: 'layers',
          items: [
            {
              title: 'Rooli',
              text: 'Kenen harkintaan vastaus nojaa?',
              nodes: ['Laadullisen UX-tutkimuksen vetäjä', 'Johtava tuoteomistaja'],
            },
            {
              title: 'Konteksti',
              text: 'Missä työ tehdään ja kenelle?',
              nodes: ['B2B SaaS -palvelun vuositilauksen päivitys', 'Terveydenhuollon SaaS'],
            },
            {
              title: 'Reunaehdot',
              text: 'Minkä on pidettävä paikkansa, oli vastaus mikä tahansa?',
              nodes: ['Lakisääteiset ALV-tiedot säilyvät', 'WCAG 2.2 AA', 'Ei yhtään luvatonta viestiä ulos'],
            },
            {
              title: 'Vastauksen muoto',
              text: 'Mitä palautetaan ja missä järjestyksessä?',
              nodes: ['Pullonkaulat poistumisen vakavuuden mukaan', 'Järjestetty päätösmatriisi'],
            },
            {
              title: 'Virhetilanteet',
              text: 'Mitä tehdään, kun näyttö puuttuu tai on ristiriitaista?',
              nodes: ['Ristiriitainen ja oletusta vastaan puhuva näyttö', 'Matala varmuus', 'Lähde ei täsmää'],
            },
          ],
        },
      ],
    },
    {
      key: 'comparator',
      title: 'Interaktiivinen vertailu: heikko vs. UX-jäsennetty kehote',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Tämä pyyntö on oikea malli Kehotelaboratoriosta, nimeltään Regulated SaaS Backlog Trade-Off Synthesizer. Sen vieressä on sama pyyntö sellaisena kuin sen voisi kirjoittaa kiireessä.',
          ],
        },
        {
          type: 'demo',
          id: 'prompt-conversation',
          title: 'Mitä tekoälyn arvattavaksi jää?',
          intro:
            'Kytke kehotteen osia päälle ja pois. Kehote kirjoittuu samalla uudelleen, ja jokainen pois otettu osa kertoo, mitä tekoälyn on nyt päätettävä itse.',
        },
      ],
    },
    {
      key: 'lab',
      title: 'Kokeile elävää kehotelaboratoriota',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Muokkaa muuttujia livenä ja kopioi tuotantokäytössä testattuja kehotemalleja uudistetusta laboratoriosta.',
            'Jokaisessa mallissa on kaksi täytettävää kohtaa, ja jokainen nimeää, mitä vastauksena pitää tulla. Siksi ==pyynnön voi käyttää uudelleen ja vastauksen voi tarkistaa.==',
          ],
        },
        {
          type: 'matrix',
          caption: 'Laboratorion kehotemallit',
          columns: ['Malli', 'Luokka', 'Täytettävät kohdat laboratorion oletuksilla', 'Mitä vastauksena pitää tulla'],
          rows: [
            {
              header: 'Regulated SaaS Backlog Trade-Off Synthesizer',
              cells: [
                'Tuotestrategia',
                'Terveydenhuollon SaaS · EU MDR- ja GDPR-auditointi 8 viikon päästä',
                'Järjestetty päätösmatriisi ja muistio johdolle',
              ],
            },
            {
              header: 'Multi-Theme Semantic Token & WCAG 2.2 Auditor',
              cells: [
                'Suunnittelujärjestelmät',
                'Indigo ja smaragdi · WCAG 2.2 AA (teksti 4,5:1, käyttöliittymä 3:1)',
                'tokens.css-määrittely ja kontrastien tarkistus\u00adtaulukko',
              ],
            },
            {
              header: 'Human-in-the-Loop Autonomy & Reversibility Spec',
              cells: [
                'Agenttipohjainen UX',
                'Sprintin automaattinen läpikäynti ja muistutukset sidosryhmille · Ei yhtään luvatonta viestiä ulos',
                'Agentin tilakaavio sekä luottamuksen ja lokin käyttöliittymämäärittely',
              ],
            },
            {
              header: 'iOS 26 Liquid Glass vs. Android 16 M3 Expressive Translator',
              cells: [
                'Käyttöliittymäarkkitehtuuri',
                'Reaaliaikainen tekoälykooste tulospuhelusta ja hintahälytysnäkymä · Tiivis mobiilinäkymä ammattilaisille',
                'Rinnakkainen määrittely komponenteista ja liikkeestä kahdelle alustalle',
              ],
            },
            {
              header: 'Adversarial Product Thesis & Blind-Spot Interrogator',
              cells: [
                'Käyttäjätutkimus',
                'Tekoälyavustajan sivupalkki lyhentää analyytikon tutkimusaikaa 40\u00a0% · Epäileväinen kokenut salkunhoitaja',
                'Etukäteisarvio riskeistä ja kumottavissa oleva käytettävyys\u00adtesti\u00adsuunnitelma',
              ],
            },
          ],
          note: 'Viimeisen rivin 40\u00a0% on väite, jota vastaan kehote hyökkää, ei tulos.',
        },
        {
          type: 'links',
          items: [
            {
              icon: 'science',
              title: 'Avaa AI UX & Kehotelaboratorio',
              text: 'Kaikki kehotemallit, täytettävät kohdat valmiina muokattaviksi.',
              href: '/fi/prompt/',
            },
            {
              icon: 'smart_toy',
              title: 'Delegate',
              text: 'Autonomiaa käsittelevä malli tapaustutkimuksena: samat kolme tasoa pelattavassa simulaattorissa.',
              href: '/fi/portfolio/delegate/',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
