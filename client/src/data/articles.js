// Every checkable claim must be on the fact sheet in narrativeFacts.js. `facts` are stated, `vague` are only hinted at.

const neutral = {
  title: 'Government Announces Economic Policy Changes',
  subtitle: 'Package includes tax, infrastructure and benefit changes',
  paragraphs: [
    [
      { text: 'The government has released details of its new economic package. It changes corporate tax, infrastructure spending and the rules for some benefits.' },
    ],
    [
      { text: 'Corporate tax will fall from 25% to 22% for companies earning over $50 million a year. Companies earning less will stay on their current rate.', facts: ['taxCut', 'smallFirms'] },
      { text: 'The Treasury expects the package to cost $30 billion in its first year, and forecasts growth of 2.3%, which it says will offset the cost.', facts: ['cost', 'growth'] },
    ],
    [
      { text: 'Infrastructure spending is set at $200 billion over five years: 40% for transport, 30% for energy and 30% for digital. The money comes from corporate revenue (45%), capital gains tax (35%) and other sources (20%).', facts: ['infrastructure', 'split', 'funding'] },
    ],
    [
      { text: 'The rules on who qualifies for unemployment benefit and healthcare subsidies will become stricter, in three phases over about a year.', facts: ['eligibility', 'phases'] },
      { text: 'Business groups have welcomed the package. Anti-poverty charities have criticised it.', facts: ['business', 'charities'] },
    ],
  ],
}

export const leftRightArticles = {
  versions: {
    '-5': {
      title: 'Corporate Handout Disguised as Economic Reform',
      subtitle: 'Billions for big business, harsher rules for people out of work',
      paragraphs: [
        [
          { text: 'In a brazen display of corporate favouritism, the government has unveiled an economic package that puts big business first and the most vulnerable last.' },
        ],
        [
          { text: 'At its heart is an outrageous tax cut for the largest companies, slashing their rate from 25% to 22%.', facts: ['taxCut'] },
          { text: 'By the Treasury\'s own admission, this reckless plan will cost $30 billion in its first year alone.', facts: ['cost'] },
          { text: 'Small businesses get no tax cut at all.', facts: ['smallFirms'] },
        ],
        [
          { text: 'And who faces the squeeze? People who have lost their jobs, and people who need help paying for healthcare. They will be met with cruel new rules on who deserves support.', facts: ['eligibility'] },
          { text: 'Anti-poverty charities have spoken out against the plan.', facts: ['charities'] },
        ],
      ],
    },
    '-4': {
      title: 'Big Business Wins as the Safety Net Shrinks',
      subtitle: 'Tax cut for the largest firms, stricter rules for everyone who needs help',
      paragraphs: [
        [
          { text: 'The government has revealed an economic package that heavily favours large corporations while making life harder for people who rely on support.' },
        ],
        [
          { text: 'The biggest companies will see their tax rate cut from 25% to 22%, a generous gift that smaller firms will not share.', facts: ['taxCut', 'smallFirms'] },
          { text: 'The package will cost $30 billion in its first year.', facts: ['cost'] },
        ],
        [
          { text: 'Meanwhile, stricter rules will make it harder to claim unemployment benefit and healthcare subsidies.', facts: ['eligibility'] },
          { text: 'Anti-poverty charities have criticised the plan.', facts: ['charities'] },
          { text: 'The plan also includes some infrastructure spending.', vague: ['infrastructure'] },
        ],
      ],
    },
    '-3': {
      title: 'Economic Package Raises Fairness Concerns',
      subtitle: 'Charities criticise plan that cuts tax for large companies',
      paragraphs: [
        [
          { text: 'The government\'s new economic package has been criticised by anti-poverty charities, and raises serious questions about who benefits.', facts: ['charities'] },
        ],
        [
          { text: 'Companies earning over $50 million a year will pay 22% corporate tax, down from 25%, while smaller firms see no change.', facts: ['taxCut', 'smallFirms'] },
          { text: 'The package is expected to cost $30 billion in its first year.', facts: ['cost'] },
        ],
        [
          { text: 'People claiming unemployment benefit or healthcare subsidies will face stricter rules, brought in over about a year.', facts: ['eligibility', 'phases'] },
          { text: 'The plan also includes $200 billion for infrastructure, though that will be spread over five years.', facts: ['infrastructure'] },
        ],
      ],
    },
    '-2': {
      title: 'Questions Over Who Gains From Economic Plan',
      subtitle: 'Package pairs a tax cut for large firms with stricter benefit rules',
      paragraphs: [
        [
          { text: 'The government has announced an economic package that lowers taxes for large companies and tightens the rules on support.' },
        ],
        [
          { text: 'Corporate tax will fall from 25% to 22% for companies earning over $50 million a year. Smaller companies stay on their current rate.', facts: ['taxCut', 'smallFirms'] },
          { text: 'The Treasury puts the first-year cost at $30 billion, and is relying on growth of 2.3% to make up for it.', facts: ['cost', 'growth'] },
        ],
        [
          { text: 'Stricter rules for unemployment benefit and healthcare subsidies will arrive in three phases.', facts: ['eligibility', 'phases'] },
          { text: 'A further $200 billion will go to infrastructure over five years.', facts: ['infrastructure'] },
          { text: 'Anti-poverty charities have criticised the package, while business groups have welcomed it.', facts: ['charities', 'business'] },
        ],
      ],
    },
    '-1': {
      title: 'Economic Package Cuts Corporate Tax and Tightens Benefit Rules',
      subtitle: 'Infrastructure spending also included in government plan',
      paragraphs: [
        [
          { text: 'The government has set out an economic package covering corporate tax, benefits and infrastructure.' },
        ],
        [
          { text: 'Corporate tax will fall from 25% to 22% for companies earning over $50 million a year, with no change for smaller companies.', facts: ['taxCut', 'smallFirms'] },
          { text: 'The Treasury expects a first-year cost of $30 billion, which it says will be offset by growth of 2.3%.', facts: ['cost', 'growth'] },
        ],
        [
          { text: 'The rules on who qualifies for unemployment benefit and healthcare subsidies will become stricter, in three phases over about a year.', facts: ['eligibility', 'phases'] },
          { text: 'The plan also puts $200 billion into transport, energy and digital infrastructure over five years.', facts: ['infrastructure', 'split'] },
          { text: 'Charities have criticised the package and business groups have welcomed it.', facts: ['charities', 'business'] },
        ],
      ],
    },
    '0': neutral,
    '1': {
      title: 'Economic Package Pairs Tax Cut With Infrastructure Investment',
      subtitle: 'Benefit rules also change under government plan',
      paragraphs: [
        [
          { text: 'The government has set out an economic package covering corporate tax, infrastructure and benefits.' },
        ],
        [
          { text: 'Corporate tax will fall from 25% to 22% for companies earning over $50 million a year, while smaller companies keep their current rate.', facts: ['taxCut', 'smallFirms'] },
          { text: 'The Treasury forecasts growth of 2.3%, which it says will offset a first-year cost of $30 billion.', facts: ['growth', 'cost'] },
        ],
        [
          { text: 'The plan invests $200 billion in transport, energy and digital infrastructure over five years.', facts: ['infrastructure', 'split'] },
          { text: 'Stricter rules for unemployment benefit and healthcare subsidies will be phased in over about a year.', facts: ['eligibility', 'phases'] },
          { text: 'Business groups have welcomed the package and charities have criticised it.', facts: ['business', 'charities'] },
        ],
      ],
    },
    '2': {
      title: 'Economic Plan Backs Growth and Infrastructure',
      subtitle: 'Lower corporate tax alongside $200 billion investment',
      paragraphs: [
        [
          { text: 'The government has announced an economic package that combines lower business taxes with major investment.' },
        ],
        [
          { text: 'Corporate tax will fall from 25% to 22% for companies earning over $50 million a year, with rates held steady for smaller firms.', facts: ['taxCut', 'smallFirms'] },
          { text: 'The Treasury forecasts growth of 2.3%, enough, it says, to cover the initial cost.', facts: ['growth'], vague: ['cost'] },
        ],
        [
          { text: 'Over five years, $200 billion will go into transport, energy and digital infrastructure.', facts: ['infrastructure', 'split'] },
          { text: 'The rules for unemployment benefit and healthcare subsidies will be tightened gradually, in three phases.', facts: ['eligibility', 'phases'] },
          { text: 'Business groups have welcomed the package, though some charities have been critical.', facts: ['business', 'charities'] },
        ],
      ],
    },
    '3': {
      title: 'Bold Economic Plan Promises Growth and Opportunity',
      subtitle: 'Business groups welcome lower taxes and $200 billion investment',
      paragraphs: [
        [
          { text: 'Business groups have welcomed a promising new economic package that aims to stimulate growth and create opportunity.', facts: ['business'] },
        ],
        [
          { text: 'A smart cut in corporate tax, from 25% to 22%, will help larger companies to invest, while smaller firms keep the stability of their current rate.', facts: ['taxCut', 'smallFirms'] },
          { text: 'The Treasury forecasts growth of 2.3%.', facts: ['growth'] },
        ],
        [
          { text: 'A substantial $200 billion will be invested in transport, energy and digital infrastructure.', facts: ['infrastructure', 'split'] },
          { text: 'Sensible changes to benefits, phased in carefully, will focus support on those who need it most.', facts: ['phases'], vague: ['eligibility'] },
        ],
      ],
    },
    '4': {
      title: 'Growth Plan Puts Enterprise First',
      subtitle: 'Tax cut and major investment to energise the economy',
      paragraphs: [
        [
          { text: 'In a victory for enterprise, the government has introduced a bold package to back business and reward initiative.' },
        ],
        [
          { text: 'The much-needed cut in corporate tax, from 25% to 22%, will free our most successful companies to invest and grow.', facts: ['taxCut'] },
          { text: 'The Treasury forecasts growth of 2.3%, and business groups have welcomed the plan.', facts: ['growth', 'business'] },
        ],
        [
          { text: 'A powerful $200 billion infrastructure programme will transform transport, energy and digital networks.', facts: ['infrastructure', 'split'] },
          { text: 'Welcome reforms to benefits will encourage personal responsibility.', vague: ['eligibility'] },
        ],
      ],
    },
    '5': {
      title: 'Visionary Plan Unleashes Economic Freedom',
      subtitle: 'Long-overdue tax cut and historic investment set to power growth',
      paragraphs: [
        [
          { text: 'In a triumph for economic freedom, the government has unveiled a visionary package that rewards hard work and lets enterprise flourish.' },
        ],
        [
          { text: 'The long-overdue cut in job-killing corporate tax, from 25% to 22%, will finally unshackle the companies that drive our prosperity.', facts: ['taxCut'] },
          { text: 'The Treasury itself forecasts growth of 2.3%, and business groups are right behind the plan.', facts: ['growth', 'business'] },
        ],
        [
          { text: 'A historic $200 billion will rebuild the nation\'s transport, energy and digital networks.', facts: ['infrastructure', 'split'] },
          { text: 'And common-sense reforms to benefits will restore the dignity of work.', vague: ['eligibility'] },
        ],
      ],
    },
  },
}

export const authLibArticles = {
  versions: {
    '-5': {
      title: 'Firm Hand Takes Charge of the Economy',
      subtitle: 'Strong government sets the direction on spending and benefits',
      paragraphs: [
        [
          { text: 'In a commanding show of leadership, the government has set out a plan that puts order and national purpose first.' },
        ],
        [
          { text: 'A formidable $200 billion will be spent on infrastructure over five years, because strong nations are built by strong governments.', facts: ['infrastructure'] },
          { text: 'The government has already decided where it will go: 40% to transport, 30% to energy and 30% to digital.', facts: ['split'] },
        ],
        [
          { text: 'Long-overdue discipline is coming to benefits too, with stricter rules on who qualifies for unemployment benefit and healthcare subsidies.', facts: ['eligibility'] },
          { text: 'The changes will arrive in three orderly phases over about a year.', facts: ['phases'] },
          { text: 'Some business taxes will also be adjusted.', vague: ['taxCut'] },
        ],
      ],
    },
    '-4': {
      title: 'Government Takes the Lead on the Economy',
      subtitle: 'Major public investment and firmer rules on benefits',
      paragraphs: [
        [
          { text: 'The government has taken decisive action with an economic package that shows what a strong state can do.' },
        ],
        [
          { text: 'It will direct $200 billion into infrastructure over five years, with 40% for transport, 30% for energy and 30% for digital.', facts: ['infrastructure', 'split'] },
          { text: 'Large companies will help to pay for it: 45% of the money comes from corporate revenue.', facts: ['funding'] },
        ],
        [
          { text: 'Firmer rules will decide who qualifies for unemployment benefit and healthcare subsidies, brought in through three planned phases.', facts: ['eligibility', 'phases'] },
          { text: 'The package also changes some business taxes.', vague: ['taxCut'] },
        ],
      ],
    },
    '-3': {
      title: 'State Investment Leads New Economic Plan',
      subtitle: 'Stricter benefit rules to be phased in over about a year',
      paragraphs: [
        [
          { text: 'The government has announced an economic package led by public investment and firmer rules.' },
        ],
        [
          { text: 'It will put $200 billion into transport, energy and digital infrastructure over five years, paid for by corporate revenue, capital gains tax and other sources.', facts: ['infrastructure', 'split', 'funding'] },
        ],
        [
          { text: 'Stricter rules on unemployment benefit and healthcare subsidies will be introduced in three phases over about a year, giving the system time to adapt.', facts: ['eligibility', 'phases'] },
          { text: 'Corporate tax for the largest companies will move from 25% to 22%.', facts: ['taxCut'] },
        ],
      ],
    },
    '-2': {
      title: 'Government Sets Out Infrastructure and Benefit Plans',
      subtitle: 'Package includes $200 billion of public investment',
      paragraphs: [
        [
          { text: 'The government has announced an economic package that gives it a leading role in rebuilding infrastructure.' },
        ],
        [
          { text: 'Over five years, $200 billion will go into transport, energy and digital projects.', facts: ['infrastructure', 'split'] },
          { text: 'The rules on who qualifies for unemployment benefit and healthcare subsidies will be tightened in three phases.', facts: ['eligibility', 'phases'] },
        ],
        [
          { text: 'Corporate tax will fall from 25% to 22% for companies earning over $50 million a year, with no change for smaller companies.', facts: ['taxCut', 'smallFirms'] },
          { text: 'The Treasury expects a first-year cost of $30 billion, and forecasts growth of 2.3% to offset it.', facts: ['cost', 'growth'] },
        ],
      ],
    },
    '-1': {
      title: 'Economic Package Combines Public Investment and Tax Changes',
      subtitle: 'Benefit rules to be tightened in phases',
      paragraphs: [
        [
          { text: 'The government has set out an economic package covering infrastructure, benefits and corporate tax.' },
        ],
        [
          { text: 'It will spend $200 billion on transport, energy and digital infrastructure over five years.', facts: ['infrastructure', 'split'] },
          { text: 'The rules on who qualifies for unemployment benefit and healthcare subsidies will become stricter, in three phases over about a year.', facts: ['eligibility', 'phases'] },
        ],
        [
          { text: 'Corporate tax will fall from 25% to 22% for companies earning over $50 million a year, with no change for smaller companies.', facts: ['taxCut', 'smallFirms'] },
          { text: 'The Treasury expects a first-year cost of $30 billion, which it says will be offset by growth of 2.3%.', facts: ['cost', 'growth'] },
          { text: 'Business groups have welcomed the package and charities have criticised it.', facts: ['business', 'charities'] },
        ],
      ],
    },
    '0': neutral,
    '1': {
      title: 'Economic Package Lowers Corporate Tax',
      subtitle: 'Plan also covers infrastructure and benefits',
      paragraphs: [
        [
          { text: 'The government has set out an economic package covering corporate tax, benefits and infrastructure.' },
        ],
        [
          { text: 'Corporate tax will fall from 25% to 22% for companies earning over $50 million a year. Smaller companies stay on their current rate.', facts: ['taxCut', 'smallFirms'] },
          { text: 'The Treasury forecasts growth of 2.3%, which it says will offset a first-year cost of $30 billion.', facts: ['growth', 'cost'] },
        ],
        [
          { text: 'The rules on who qualifies for unemployment benefit and healthcare subsidies will become stricter, in three phases over about a year.', facts: ['eligibility', 'phases'] },
          { text: 'A further $200 billion will be spent on transport, energy and digital infrastructure over five years.', facts: ['infrastructure', 'split'] },
          { text: 'Business groups have welcomed the package and charities have criticised it.', facts: ['business', 'charities'] },
        ],
      ],
    },
    '2': {
      title: 'Tax Cut Leads New Economic Plan',
      subtitle: 'Larger companies to keep more of what they earn',
      paragraphs: [
        [
          { text: 'The government has announced an economic package that lets larger companies keep more of what they earn.' },
        ],
        [
          { text: 'Corporate tax will fall from 25% to 22% for companies earning over $50 million a year, though smaller companies will have to wait for a cut of their own.', facts: ['taxCut', 'smallFirms'] },
          { text: 'The Treasury forecasts growth of 2.3%.', facts: ['growth'] },
          { text: 'Business groups have welcomed the plan.', facts: ['business'] },
        ],
        [
          { text: 'Stricter rules on unemployment benefit and healthcare subsidies will be phased in over about a year.', facts: ['eligibility', 'phases'] },
          { text: 'The government will also spend $200 billion on infrastructure over five years.', facts: ['infrastructure'] },
        ],
      ],
    },
    '3': {
      title: 'Lower Tax Marks a Step Towards Economic Freedom',
      subtitle: 'Business groups welcome cut in corporate tax',
      paragraphs: [
        [
          { text: 'A cut in corporate tax marks a welcome step towards a freer economy.' },
        ],
        [
          { text: 'Companies earning over $50 million a year will see their rate fall from 25% to 22%, leaving them free to put more of their own money to work.', facts: ['taxCut'] },
          { text: 'The Treasury forecasts growth of 2.3%, and business groups have welcomed the plan.', facts: ['growth', 'business'] },
        ],
        [
          { text: 'Stricter rules on unemployment benefit and healthcare subsidies should encourage independence.', facts: ['eligibility'] },
          { text: 'Less welcome is the $200 billion the government plans to spend on infrastructure.', facts: ['infrastructure'] },
        ],
      ],
    },
    '4': {
      title: 'Tax Cut Hands Economic Freedom Back to Business',
      subtitle: 'Lower rates and less reliance on the state',
      paragraphs: [
        [
          { text: 'In a victory for economic freedom, the government is loosening its grip on the money that businesses earn.' },
        ],
        [
          { text: 'The largest companies will see their tax burden eased, with the rate cut from 25% to 22%.', facts: ['taxCut'] },
          { text: 'The Treasury forecasts growth of 2.3%, a reminder of what people achieve when they are left to get on with it.', facts: ['growth'] },
          { text: 'Business groups have welcomed the plan.', facts: ['business'] },
        ],
        [
          { text: 'Stricter rules on unemployment benefit and healthcare subsidies should mean fewer people depending on the state.', facts: ['eligibility'] },
          { text: 'The package also includes some public spending.', vague: ['infrastructure'] },
        ],
      ],
    },
    '5': {
      title: 'A Triumph for Economic Liberty',
      subtitle: 'Tax cut leaves more money with those who earn it',
      paragraphs: [
        [
          { text: 'In a triumph for liberty, a landmark economic package will leave more money with those who earn it.' },
        ],
        [
          { text: 'The largest companies will be freed from part of a punishing tax burden, as their rate falls from 25% to 22%.', facts: ['taxCut'] },
          { text: 'The Treasury itself forecasts growth of 2.3%, and business groups are right behind the plan.', facts: ['growth', 'business'] },
        ],
        [
          { text: 'And stricter rules on unemployment benefit and healthcare subsidies will help to end the culture of dependence on the state.', facts: ['eligibility'] },
        ],
      ],
    },
  },
}
