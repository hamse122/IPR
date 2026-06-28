export interface SummaryItem {
  id: string
  image?: string
  date: string
  categories: { label: string }[]
  title: string
  text?: string
  variant?: 'topimg' | 'leftimg'
}

export const sliderPosts: SummaryItem[] = [
  {
    id: 'slide-1',
    image: '/assets/images/slider/slide-1.jpg',
    date: '26 May 2026',
    categories: [{ label: 'Blogs' }],
    title:
      'Why domestic resource mobilisation, private sector engagement, and philanthropic partnerships are critical for financing universal health coverage in Africa',
    variant: 'topimg',
  },
  {
    id: 'slide-2',
    image: '/assets/images/slider/slide-2.png',
    date: '20 April 2026',
    categories: [{ label: 'Blogs' }],
    title:
      'Political party financing in West Africa: Democratic transparency or entrenched clientelism? Insight from the African Integrity Indicators',
    variant: 'topimg',
  },
  {
    id: 'slide-3',
    image: '/assets/images/slider/slide-3.png',
    date: '27 April 2026',
    categories: [{ label: 'Blogs' }, { label: 'Uncategorized' }],
    title:
      'From knowledge gaps to skills gains: Lessons from Gender-Responsive Budgeting training workshops in Kenya',
    variant: 'topimg',
  },
]

export const featuredResources: SummaryItem[] = [
  {
    id: 'featured-1',
    image: '/assets/images/featured/strategy-2030.png',
    date: '30 April 2025',
    categories: [{ label: 'News' }],
    title: 'AFIDEP Strategy 2030',
    variant: 'topimg',
  },
  {
    id: 'featured-2',
    image: '/assets/images/featured/zambia-health.jpg',
    date: '10 July 2025',
    categories: [{ label: 'Blogs' }],
    title:
      "Strengthen Zambia's pandemic preparedness and response by increasing domestic health funding",
    variant: 'topimg',
  },
  {
    id: 'featured-3',
    image: '/assets/images/featured/gender-healthcare.png',
    date: '7 April 2025',
    categories: [{ label: 'Research Briefs' }],
    title: 'Integrating gender and evidence-based practices in healthcare decision-making',
    text: 'This story of change is part of a series that illustrates the early results of a 2-Week Virtual LEEPS Evidence-Informed and Equity in Policymaking Training Workshop delivered to members of the Africa Research Impact Network (ARIN) who attended the training.',
    variant: 'leftimg',
  },
]

export const focusAreas = [
  {
    id: 'focus-population',
    image: '/assets/images/focus/population.jpg',
    title: 'Population Dynamics and the Demographic Dividend',
    text: "We focus on clarifying the implications of population change –including population growth, age structure changes, migration and urbanisation– on Africa's development prospects.",
  },
  {
    id: 'focus-health',
    image: '/assets/images/focus/health.jpg',
    title: 'Health and Wellbeing',
    text: 'This is an area of our work that aims to promote and nurture strong health systems in African countries in order to make significant progress on persistent health challenges as well as emerging epidemics such as non-communicable diseases, antimicrobial resistance, neglected tropical diseases and many others.',
  },
  {
    id: 'focus-education',
    image: '/assets/images/focus/education.jpg',
    title: 'Education and Skills Development',
    text: "Our work on this theme focuses on synthesising and translating evidence and promoting its use in order to enhance the prioritisation of education and skill development and guide operationalisation of education reforms to turn Africa's youthful population into a driving force for socioeconomic transformation and development.",
  },
  {
    id: 'focus-climate',
    image: '/assets/images/focus/climate.jpg',
    title: 'The Environment and Climate Change',
    text: 'Our work on this theme focuses on support African governments to apply systems thinking and planning in their efforts to address the challenges posed by the combined effect of rapid population growth and climate change on the continent.',
  },
  {
    id: 'focus-governance',
    image: '/assets/images/focus/governance.jpg',
    title: 'Governance and Accountability',
    text: 'Our work on this theme focuses on strengthening capacity for evidence-informed decision-making as a mechanism for enhancing better governance and accountability in service delivery and use of public resources. We also look at the intersection of governance with gender equality.',
  },
  {
    id: 'focus-gender',
    image: '/assets/images/focus/gender.jpg',
    title: 'Gender Equity',
    text: 'We place great emphasis on understanding how to accelerate gender equality, how to address barriers to female participation in all spheres of life, and how to improve health and economic outcomes for girls, boys, men and women.',
  },
  {
    id: 'focus-eipm',
    image: '/assets/images/focus/eipm.jpg',
    title: 'EIPM',
    text: 'The EIDM/EIPM Portal is a digital repository catering to information and knowledge sharing needs of researchers, policymakers, media, civil society and other stakeholders working in the evidence-informed policy and decision-making (EIDM/EIPM) space.',
  },
]

export const objectives = [
  {
    id: 'objective-1',
    title: 'Strengthen Capacity in Evidence Use for Decision-Making',
    text: 'In order for Africa to achieve sustained, equitable development, the decision-making practices— especially in the public sector —should be underpinned by evidence. This requires a culture of consistent evidence use, especially in the public sector.',
  },
  {
    id: 'objective-2',
    title: 'Provide Evidence and Technical Assistance to Accelerate Achievement of SDGs',
    text: "While supporting African governments in policy formulation, we have identified gaps in the use of evidence for priority-setting, programme implementation and performance management. Policymakers' requests for evidence to help them move from policy formulation to prioritisation of interventions further confirms the existence of these gaps.",
  },
]

export const publications: SummaryItem[] = [
  {
    id: 'pub-1',
    image: '/assets/images/publications/pub-1.png',
    date: '11 June 2026',
    categories: [{ label: 'Evidence Brief' }],
    title: 'Advancing Adolescent and Youth SRHR in Africa: What Works',
    text: 'This evidence brief synthesises what works in advancing adolescent and youth sexual and reproductive health and rights across Africa.',
    variant: 'leftimg',
  },
  {
    id: 'pub-2',
    image: '/assets/images/publications/pub-2.png',
    date: '8 June 2026',
    categories: [{ label: 'General' }],
    title: 'Evi4Dev 2025 Conference Call to Action',
    text: 'In Nairobi, Kenya, from May 6- 8, 2025, we gathered for the inaugural Evidence for Development (Evi4Dev) Conference.',
    variant: 'leftimg',
  },
]

export const multimedia: SummaryItem[] = [
  {
    id: 'mm-1',
    image: '/assets/images/multimedia/mm-1.png',
    date: '11 June 2026',
    categories: [{ label: 'Infographics' }],
    title: 'What Drives Progress in Achieving Adolescent SRHR Targets in Low and Middle-Income Countries?',
    variant: 'topimg',
  },
  {
    id: 'mm-2',
    image: '/assets/images/multimedia/mm-2.png',
    date: '17 February 2026',
    categories: [{ label: 'Videos' }],
    title: 'AFIDEP Impact Video',
    variant: 'topimg',
  },
  {
    id: 'mm-3',
    image: '/assets/images/multimedia/mm-3.png',
    date: '18 December 2025',
    categories: [{ label: 'Videos' }],
    title: 'Eliya Message to Uganda conference',
    variant: 'topimg',
  },
  {
    id: 'mm-4',
    image: '/assets/images/multimedia/mm-4.png',
    date: '18 December 2025',
    categories: [{ label: 'Videos' }],
    title: 'The LIGHT Consortium Impact Story',
    variant: 'topimg',
  },
]
