// Questions only, never answers, and none that assumes a claim.
export const wealthTaxQuestions = {
  text: 'Should the UK tax wealth?',
  leadsTo: [
    {
      text: 'What counts as wealth?',
      leadsTo: [
        {
          text: 'Does the home you live in count?',
          leadsTo: [
            {
              text: 'What if you own a valuable home but have very little money coming in?',
              leadsTo: [
                {
                  text: 'Could you pay later, when the home is sold?',
                  leadsTo: [
                    { text: 'What if the bill grows bigger than the sale?' },
                    { text: 'Who pays if the home is left to your children?' },
                  ],
                },
                { text: 'Should anyone ever have to move to pay a tax?' },
              ],
            },
            { text: 'Is it fair if two people with the same wealth pay different amounts because one of them rents?' },
          ],
        },
        {
          text: 'Does a pension count?',
          leadsTo: [
            {
              text: 'How do you put a value on a pension you can\'t touch for 20 years?',
              leadsTo: [
                { text: 'Who decides that value: you, or the taxman?' },
                { text: 'What happens if the value halves the year after you\'ve paid?' },
              ],
            },
            {
              text: 'Is a promised pension worth the same as a pot of money?',
              leadsTo: [
                { text: 'Would a nurse and a business owner be treated the same?' },
              ],
            },
          ],
        },
        {
          text: 'Does a business you built count?',
          leadsTo: [
            {
              text: 'What is a business worth if nobody has offered to buy it?',
              leadsTo: [
                { text: 'Who would you trust to say?' },
                { text: 'What if two experts disagree by millions?' },
              ],
            },
            {
              text: 'What if all the money is tied up in the business?',
              leadsTo: [
                {
                  text: 'Would the owner have to sell part of it to pay?',
                  leadsTo: [
                    {
                      text: 'Who would buy it?',
                      leadsTo: [
                        { text: 'Does it matter if the buyer is in another country?' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: 'Do paintings, jewellery and classic cars count?',
          leadsTo: [
            {
              text: 'How would anyone know you own them?',
              leadsTo: [
                { text: 'How far into your private life should the taxman be allowed to look?' },
              ],
            },
          ],
        },
        {
          text: 'Do your debts come off the total?',
          leadsTo: [
            { text: 'Could someone borrow money just to look less wealthy?' },
          ],
        },
      ],
    },
    {
      text: 'Who would pay it?',
      leadsTo: [
        {
          text: 'How much is enough to be called wealthy?',
          leadsTo: [
            { text: 'Should it be the same in London as in Sunderland?' },
            {
              text: 'Should the line move as prices rise?',
              leadsTo: [
                { text: 'What happens to people who drift over it without feeling any richer?' },
              ],
            },
          ],
        },
        {
          text: 'Is it each person, or each household?',
          leadsTo: [
            { text: 'What if a couple splits everything between them?' },
            { text: 'What about money put in a child\'s name?' },
          ],
        },
        {
          text: 'What about people who live here but keep their wealth abroad?',
          leadsTo: [
            {
              text: 'Would other countries tell us what they own?',
              leadsTo: [
                { text: 'What would those countries want in return?' },
              ],
            },
          ],
        },
        { text: 'What about people who live abroad but own half a street here?' },
      ],
    },
    {
      text: 'What is it for?',
      leadsTo: [
        {
          text: 'Is it to raise money?',
          leadsTo: [
            {
              text: 'How much would it raise?',
              leadsTo: [
                { text: 'How much would it cost to collect?' },
                {
                  text: 'Who worked out the estimate, and what did they assume?',
                  leadsTo: [
                    { text: 'Who paid for that research?' },
                    { text: 'Has anyone checked it against what happened somewhere else?' },
                  ],
                },
              ],
            },
            {
              text: 'What would the money be spent on?',
              leadsTo: [
                { text: 'Could you trust that promise after the next election?' },
              ],
            },
            {
              text: 'Could the same money be raised more simply?',
              leadsTo: [
                {
                  text: 'Would it be easier to change the taxes we already have?',
                  leadsTo: [
                    { text: 'Which ones, and who would lose out?' },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: 'Is it to make the country more equal?',
          leadsTo: [
            {
              text: 'Equal in what: money, chances or power?',
              leadsTo: [
                {
                  text: 'Does great wealth buy political influence?',
                  leadsTo: [
                    { text: 'Would a tax change that, or would a different rule work better?' },
                  ],
                },
              ],
            },
            {
              text: 'How equal is equal enough?',
              leadsTo: [
                { text: 'Who gets to decide that?' },
              ],
            },
          ],
        },
        {
          text: 'Is it because it\'s fair?',
          leadsTo: [
            {
              text: 'Has some of that money been taxed already?',
              leadsTo: [
                { text: 'Does that matter, if other money gets taxed twice too?' },
              ],
            },
            {
              text: 'Does it matter how someone got their wealth?',
              leadsTo: [
                { text: 'Is inheriting it different from earning it?' },
                {
                  text: 'Is luck different from hard work?',
                  leadsTo: [
                    { text: 'How would you tell them apart?' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      text: 'What would people do about it?',
      leadsTo: [
        {
          text: 'Would some of them leave?',
          leadsTo: [
            {
              text: 'How many, and how would we know why they left?',
              leadsTo: [
                { text: 'Would they have gone anyway?' },
              ],
            },
            {
              text: 'What would they take with them?',
              leadsTo: [
                { text: 'Can you move a house, or a factory?' },
              ],
            },
            {
              text: 'Could you charge people for leaving?',
              leadsTo: [
                { text: 'Should a country be able to do that?' },
              ],
            },
          ],
        },
        {
          text: 'Would they find ways around it?',
          leadsTo: [
            {
              text: 'Who can afford the advice to do that?',
              leadsTo: [
                { text: 'Does the bill then land on people who are just over the line?' },
              ],
            },
            {
              text: 'Can the rules be written so tightly that nobody can?',
              leadsTo: [
                { text: 'What happens to honest people who get the paperwork wrong?' },
              ],
            },
          ],
        },
        {
          text: 'Would they invest less?',
          leadsTo: [
            {
              text: 'Or would they put their money to better use, so it earns enough to cover the tax?',
              leadsTo: [
                {
                  text: 'How would we find out without trying it?',
                  leadsTo: [
                    { text: 'And if we tried it, how easily could we stop?' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      text: 'Has anyone tried it?',
      leadsTo: [
        {
          text: 'Which countries have, and which ones stopped?',
          leadsTo: [
            {
              text: 'Did they stop because it failed, or because the government changed?',
              leadsTo: [
                { text: 'Who is telling that story, and what do they want you to think?' },
              ],
            },
            { text: 'Was theirs the same kind of tax?' },
          ],
        },
        { text: 'Is the UK enough like them for it to matter?' },
      ],
    },
    {
      text: 'Who are you really voting for?',
      leadsTo: [
        {
          text: 'What if the party promising it also promises things you can\'t stand?',
          leadsTo: [
            { text: 'Which matters more to you?' },
          ],
        },
        {
          text: 'Would the tax they bring in be the one they described?',
          leadsTo: [
            { text: 'Would you get a say on the details?' },
          ],
        },
      ],
    },
  ],
}
