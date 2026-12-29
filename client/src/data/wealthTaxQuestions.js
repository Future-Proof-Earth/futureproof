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
                    {
                      text: 'What if the bill grows bigger than the sale?',
                      leadsTo: [
                        {
                          text: 'Does the rest get written off?',
                          leadsTo: [
                            { text: 'Is that fair to someone who paid on time?' },
                            { text: 'Would people plan for that on purpose?' },
                          ],
                        },
                      ],
                    },
                    {
                      text: 'Who pays if the home is left to your children?',
                      leadsTo: [
                        {
                          text: 'What if one of them still lives there?',
                          leadsTo: [
                            {
                              text: 'Should looking after a parent earn you the right to stay?',
                              leadsTo: [
                                { text: 'How would you prove that you did?' },
                                { text: 'What about someone who cared for them but isn\'t family?' },
                              ],
                            },
                            { text: 'What if the children can\'t agree on what to do?' },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  text: 'Should anyone ever have to move to pay a tax?',
                  leadsTo: [
                    {
                      text: 'Is there a difference between can\'t pay and won\'t pay?',
                      leadsTo: [
                        {
                          text: 'Who gets to judge which one it is?',
                          leadsTo: [
                            { text: 'What do they do with the people they get wrong?' },
                          ],
                        },
                        {
                          text: 'What should happen to someone who simply refuses?',
                          leadsTo: [
                            { text: 'Would you send them to prison?' },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'Is it fair if two people with the same wealth pay different amounts because one of them rents?',
              leadsTo: [
                {
                  text: 'Should owning a home be treated differently from owning anything else?',
                  leadsTo: [
                    {
                      text: 'Is a home somewhere to live, or an investment?',
                      leadsTo: [
                        {
                          text: 'Can it be both, and does the tax have to choose?',
                          leadsTo: [
                            {
                              text: 'What would each choice do to house prices?',
                              leadsTo: [
                                { text: 'Would you still vote for it if your own home lost value?' },
                              ],
                            },
                          ],
                        },
                        { text: 'Who does it suit for house prices to keep going up?' },
                      ],
                    },
                    {
                      text: 'What about a second home?',
                      leadsTo: [
                        { text: 'What if you rent it to someone who needs it?' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: 'Does a pension count?',
          leadsTo: [
            {
              text: 'How do you put a value on a pension you can\'t touch for 20 years?',
              leadsTo: [
                {
                  text: 'Who decides that value: you, or the taxman?',
                  leadsTo: [
                    {
                      text: 'What if you disagree?',
                      leadsTo: [
                        {
                          text: 'Can you afford to argue your case?',
                          leadsTo: [
                            { text: 'Should the state pay for that?' },
                          ],
                        },
                        {
                          text: 'Should someone independent make the final decision?',
                          leadsTo: [
                            { text: 'Who picks them?' },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  text: 'What happens if the value halves the year after you\'ve paid?',
                  leadsTo: [
                    {
                      text: 'Do you get some of it back?',
                      leadsTo: [
                        { text: 'Would the country be able to plan its spending if it had to give money back?' },
                        { text: 'Do you pay more if the value doubles instead?' },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'Is a promised pension worth the same as a pot of money?',
              leadsTo: [
                {
                  text: 'Would a nurse and a business owner be treated the same?',
                  leadsTo: [
                    {
                      text: 'Is a pension from the state a kind of wealth?',
                      leadsTo: [
                        {
                          text: 'What about the right to use the NHS?',
                          leadsTo: [
                            { text: 'Where do you stop counting?' },
                            { text: 'Is a good school nearby a kind of wealth too?' },
                          ],
                        },
                        { text: 'Can you count on it still being there when you retire?' },
                      ],
                    },
                  ],
                },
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
                {
                  text: 'Who would you trust to say?',
                  leadsTo: [
                    {
                      text: 'What if they are paid by the person they\'re valuing?',
                      leadsTo: [
                        {
                          text: 'What if they are paid by the government instead?',
                          leadsTo: [
                            { text: 'Is anyone in this truly neutral?' },
                          ],
                        },
                        { text: 'What should happen to them if they get it badly wrong?' },
                      ],
                    },
                  ],
                },
                {
                  text: 'What if two experts disagree by millions?',
                  leadsTo: [
                    {
                      text: 'Do you take the higher, the lower, or the middle?',
                      leadsTo: [
                        {
                          text: 'How long would that take to settle, for every business in the country?',
                          leadsTo: [
                            { text: 'Who does the work, and what would they stop doing instead?' },
                          ],
                        },
                        { text: 'Would both sides start exaggerating if they knew it would be the middle?' },
                      ],
                    },
                  ],
                },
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
                        {
                          text: 'Does it matter if the buyer is in another country?',
                          leadsTo: [
                            {
                              text: 'Would the jobs stay here?',
                              leadsTo: [
                                {
                                  text: 'What if the business does better under them?',
                                  leadsTo: [
                                    { text: 'Better for whom?' },
                                    { text: 'What if it closes?' },
                                  ],
                                },
                                {
                                  text: 'Would the profits stay here?',
                                  leadsTo: [
                                    { text: 'Do they stay here now?' },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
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
                {
                  text: 'How far into your private life should the taxman be allowed to look?',
                  leadsTo: [
                    {
                      text: 'Should they be able to see inside your home?',
                      leadsTo: [
                        {
                          text: 'What about inside your bank account?',
                          leadsTo: [
                            {
                              text: 'Who else could get hold of that information?',
                              leadsTo: [
                                { text: 'What happens when it leaks?' },
                              ],
                            },
                            {
                              text: 'What if a computer looked, and no person ever did?',
                              leadsTo: [
                                { text: 'What if the computer is wrong about you?' },
                              ],
                            },
                          ],
                        },
                        { text: 'Would you mind if you had nothing to hide?' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: 'Do your debts come off the total?',
          leadsTo: [
            {
              text: 'Could someone borrow money just to look less wealthy?',
              leadsTo: [
                {
                  text: 'How would you tell that from an ordinary loan?',
                  leadsTo: [
                    { text: 'Should the taxman be able to ask why you borrowed it?' },
                    { text: 'Would banks have to report every loan they make?' },
                  ],
                },
              ],
            },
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
            {
              text: 'Should it be the same in London as in Sunderland?',
              leadsTo: [
                {
                  text: 'If not, where do you draw the borders?',
                  leadsTo: [
                    { text: 'What happens to the house on either side of the line?' },
                    { text: 'Would people move just to be on the right side?' },
                    { text: 'What happens when an area gets richer or poorer?' },
                  ],
                },
              ],
            },
            {
              text: 'Should the line move as prices rise?',
              leadsTo: [
                {
                  text: 'What happens to people who drift over it without feeling any richer?',
                  leadsTo: [
                    {
                      text: 'Is feeling rich the same as being rich?',
                      leadsTo: [
                        {
                          text: 'Who do people compare themselves with?',
                          leadsTo: [
                            { text: 'Who are you comparing yourself with right now?' },
                          ],
                        },
                        {
                          text: 'Can you be wealthy and still worry about money?',
                          leadsTo: [
                            { text: 'Should the tax care how worried you are?' },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: 'Is it each person, or each household?',
          leadsTo: [
            {
              text: 'What if a couple splits everything between them?',
              leadsTo: [
                {
                  text: 'What if they aren\'t married?',
                  leadsTo: [
                    {
                      text: 'What if they are only pretending to be apart?',
                      leadsTo: [
                        { text: 'Do you want someone checking?' },
                      ],
                    },
                    {
                      text: 'What if they are getting divorced?',
                      leadsTo: [
                        { text: 'Who pays while they argue over who owns what?' },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'What about money put in a child\'s name?',
              leadsTo: [
                {
                  text: 'Is it really the child\'s?',
                  leadsTo: [
                    { text: 'What if they can\'t touch it until they\'re grown up?' },
                    { text: 'Should a child ever pay tax?' },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: 'What about people who live here but keep their wealth abroad?',
          leadsTo: [
            {
              text: 'Would other countries tell us what they own?',
              leadsTo: [
                {
                  text: 'What would those countries want in return?',
                  leadsTo: [
                    {
                      text: 'Would we have to share what we know about their citizens?',
                      leadsTo: [
                        {
                          text: 'Even with a government we don\'t trust?',
                          leadsTo: [
                            { text: 'Who decides which governments we trust?' },
                          ],
                        },
                        { text: 'Would we be happy for them to use it however they like?' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: 'What about people who live abroad but own half a street here?',
          leadsTo: [
            {
              text: 'How would we know who really owns it?',
              leadsTo: [
                {
                  text: 'What if the owner is a company that is owned by another company?',
                  leadsTo: [
                    { text: 'How many layers down are you willing to pay someone to look?' },
                    { text: 'What if one of those companies is somewhere that won\'t answer?' },
                  ],
                },
                {
                  text: 'Should everyone be able to look it up?',
                  leadsTo: [
                    { text: 'What if the owner is hiding from someone dangerous?' },
                  ],
                },
              ],
            },
          ],
        },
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
                {
                  text: 'How much would it cost to collect?',
                  leadsTo: [
                    {
                      text: 'Does the taxman have enough people to do it?',
                      leadsTo: [
                        {
                          text: 'Should those people be chasing other unpaid tax first?',
                          leadsTo: [
                            { text: 'How would you work out which brings in more?' },
                          ],
                        },
                        { text: 'How long would it take to train more?' },
                      ],
                    },
                  ],
                },
                {
                  text: 'Who worked out the estimate, and what did they assume?',
                  leadsTo: [
                    {
                      text: 'Who paid for that research?',
                      leadsTo: [
                        {
                          text: 'Does that make it wrong?',
                          leadsTo: [
                            {
                              text: 'How would you check it yourself?',
                              leadsTo: [
                                { text: 'Have you got the time?' },
                                {
                                  text: 'Who would you believe if you couldn\'t?',
                                  leadsTo: [
                                    { text: 'Why them?' },
                                  ],
                                },
                              ],
                            },
                            { text: 'Would you have asked who paid if you liked the answer?' },
                          ],
                        },
                      ],
                    },
                    {
                      text: 'Has anyone checked it against what happened somewhere else?',
                      leadsTo: [
                        {
                          text: 'Did they pick the example that suited them?',
                          leadsTo: [
                            { text: 'What did they leave out?' },
                            { text: 'Are you picking the example that suits you?' },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'What would the money be spent on?',
              leadsTo: [
                {
                  text: 'Could you trust that promise after the next election?',
                  leadsTo: [
                    {
                      text: 'Should the money be locked to one purpose?',
                      leadsTo: [
                        {
                          text: 'What if there is an emergency?',
                          leadsTo: [
                            { text: 'Who decides what counts as one?' },
                          ],
                        },
                        { text: 'What if it raises more than that purpose needs?' },
                        { text: 'What if it raises less?' },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'Could the same money be raised more simply?',
              leadsTo: [
                {
                  text: 'Would it be easier to change the taxes we already have?',
                  leadsTo: [
                    {
                      text: 'Which ones, and who would lose out?',
                      leadsTo: [
                        {
                          text: 'Have those people been asked?',
                          leadsTo: [
                            { text: 'Would they vote for it if they were?' },
                            {
                              text: 'Do they even know it could happen?',
                              leadsTo: [
                                { text: 'Whose job is it to tell them?' },
                              ],
                            },
                          ],
                        },
                      ],
                    },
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
                    {
                      text: 'Would a tax change that, or would a different rule work better?',
                      leadsTo: [
                        {
                          text: 'What about a limit on political donations?',
                          leadsTo: [
                            {
                              text: 'What about owning a newspaper?',
                              leadsTo: [
                                {
                                  text: 'What about owning the app you read it on?',
                                  leadsTo: [
                                    { text: 'How would you know if it had changed your mind?' },
                                  ],
                                },
                                { text: 'Can the press be free if the state decides who may own it?' },
                              ],
                            },
                            {
                              text: 'Should a trade union and a billionaire have the same limit?',
                              leadsTo: [
                                { text: 'What about a charity?' },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'How equal is equal enough?',
              leadsTo: [
                {
                  text: 'Who gets to decide that?',
                  leadsTo: [
                    {
                      text: 'Should people who don\'t pay the tax get to vote on it?',
                      leadsTo: [
                        {
                          text: 'Should people who do pay it get more of a say?',
                          leadsTo: [
                            { text: 'What happens to a democracy if they do?' },
                          ],
                        },
                        {
                          text: 'Should people who won\'t live to see the effects get to vote on it?',
                          leadsTo: [
                            { text: 'What about people too young to vote, who will?' },
                          ],
                        },
                      ],
                    },
                  ],
                },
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
                {
                  text: 'Does that matter, if other money gets taxed twice too?',
                  leadsTo: [
                    {
                      text: 'Is it worse to tax something twice, or to never tax it at all?',
                      leadsTo: [
                        {
                          text: 'Is there wealth that has never been taxed?',
                          leadsTo: [
                            { text: 'How did that happen, and who allowed it?' },
                          ],
                        },
                        {
                          text: 'Does it matter how many times, if the total is fair?',
                          leadsTo: [
                            { text: 'What would a fair total be?' },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'Does it matter how someone got their wealth?',
              leadsTo: [
                {
                  text: 'Is inheriting it different from earning it?',
                  leadsTo: [
                    {
                      text: 'Is it wrong to want to leave something to your children?',
                      leadsTo: [
                        {
                          text: 'Does it matter to the children who are left nothing?',
                          leadsTo: [
                            {
                              text: 'Is that for the state to put right?',
                              leadsTo: [
                                { text: 'Where would you want it to stop?' },
                              ],
                            },
                            {
                              text: 'Is it better to lift them up or to bring others down?',
                              leadsTo: [
                                { text: 'Can you do one without the other?' },
                              ],
                            },
                          ],
                        },
                        { text: 'How much is something?' },
                      ],
                    },
                  ],
                },
                {
                  text: 'Is luck different from hard work?',
                  leadsTo: [
                    {
                      text: 'How would you tell them apart?',
                      leadsTo: [
                        {
                          text: 'Does being born clever count as luck?',
                          leadsTo: [
                            {
                              text: 'Does being born here count as luck?',
                              leadsTo: [
                                { text: 'What do we owe each other because of it?' },
                              ],
                            },
                            { text: 'Does being taught to work hard count as luck?' },
                          ],
                        },
                      ],
                    },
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
                {
                  text: 'Would they have gone anyway?',
                  leadsTo: [
                    {
                      text: 'Who could you ask, and would they tell you the truth?',
                      leadsTo: [
                        { text: 'Would they know the truth about themselves?' },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'What would they take with them?',
              leadsTo: [
                {
                  text: 'Can you move a house, or a factory?',
                  leadsTo: [
                    {
                      text: 'Can you move the company that owns it?',
                      leadsTo: [
                        { text: 'Does the tax follow the person or the thing?' },
                        { text: 'Would it still have to follow our rules if it sells things here?' },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'Could you charge people for leaving?',
              leadsTo: [
                {
                  text: 'Should a country be able to do that?',
                  leadsTo: [
                    {
                      text: 'What if you came here with nothing and made it all here?',
                      leadsTo: [
                        {
                          text: 'What if you made it somewhere else and brought it with you?',
                          leadsTo: [
                            {
                              text: 'How long do you have to live somewhere before you owe it something?',
                              leadsTo: [
                                { text: 'Owe it what?' },
                              ],
                            },
                          ],
                        },
                        {
                          text: 'How much of it did you make on your own?',
                          leadsTo: [
                            { text: 'Who built the roads you used?' },
                            { text: 'Who else had the same roads and didn\'t do it?' },
                          ],
                        },
                      ],
                    },
                  ],
                },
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
                {
                  text: 'Does the bill then land on people who are just over the line?',
                  leadsTo: [
                    {
                      text: 'Would they still support it in five years\' time?',
                      leadsTo: [
                        { text: 'What happens to the plan if they don\'t?' },
                        { text: 'Would the government quietly change who has to pay?' },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'Can the rules be written so tightly that nobody can?',
              leadsTo: [
                {
                  text: 'What happens to honest people who get the paperwork wrong?',
                  leadsTo: [
                    {
                      text: 'Should a mistake cost the same as a lie?',
                      leadsTo: [
                        { text: 'How would anyone tell from a form?' },
                        { text: 'What if the person who made the mistake was your accountant?' },
                      ],
                    },
                  ],
                },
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
                    {
                      text: 'And if we tried it, how easily could we stop?',
                      leadsTo: [
                        {
                          text: 'What would count as it having failed?',
                          leadsTo: [
                            {
                              text: 'Should that be agreed before it starts?',
                              leadsTo: [
                                {
                                  text: 'Who would you trust to hold them to it?',
                                  leadsTo: [
                                    { text: 'Would you admit it if you had been wrong?' },
                                  ],
                                },
                                { text: 'What if something nobody expected changes everything halfway through?' },
                              ],
                            },
                            {
                              text: 'How long would you give it?',
                              leadsTo: [
                                { text: 'What if it needs longer than one government gets?' },
                              ],
                            },
                          ],
                        },
                      ],
                    },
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
                {
                  text: 'Who is telling that story, and what do they want you to think?',
                  leadsTo: [
                    {
                      text: 'Where did you first hear it?',
                      leadsTo: [
                        {
                          text: 'Have you ever heard the other side tell it?',
                          leadsTo: [
                            { text: 'Could you explain their side well enough that they\'d agree with you?' },
                            { text: 'Did you listen, or did you wait for your turn to argue?' },
                          ],
                        },
                        {
                          text: 'Why did it reach you, and not something else?',
                          leadsTo: [
                            { text: 'Who gains from you seeing it?' },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              text: 'Was theirs the same kind of tax?',
              leadsTo: [
                {
                  text: 'Did they have other taxes that we don\'t?',
                  leadsTo: [
                    { text: 'Can you copy one part of a country\'s system without the rest?' },
                    { text: 'Do people there get something back that we don\'t?' },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: 'Is the UK enough like them for it to matter?',
          leadsTo: [
            {
              text: 'Like them in what way: size, money or trust in the government?',
              leadsTo: [
                {
                  text: 'Do people here trust the government enough for it to work?',
                  leadsTo: [
                    { text: 'How does a government earn that back?' },
                  ],
                },
                { text: 'Were they in a different time as well as a different place?' },
              ],
            },
          ],
        },
      ],
    },
    {
      text: 'Who are you really voting for?',
      leadsTo: [
        {
          text: 'What if the party promising it also promises things you can\'t stand?',
          leadsTo: [
            {
              text: 'Which matters more to you?',
              leadsTo: [
                {
                  text: 'Would you give the same answer if you were poorer?',
                  leadsTo: [
                    {
                      text: 'Would you give the same answer if you were richer?',
                      leadsTo: [
                        { text: 'Then is it your opinion, or your circumstances?' },
                      ],
                    },
                    { text: 'Would you give the same answer if you were older?' },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: 'Would the tax they bring in be the one they described?',
          leadsTo: [
            {
              text: 'Would you get a say on the details?',
              leadsTo: [
                {
                  text: 'Would you know enough to use it?',
                  leadsTo: [
                    {
                      text: 'How many questions would you need to open first?',
                      leadsTo: [
                        { text: 'Who should decide if nobody can open them all?' },
                        { text: 'How would you know when to stop?' },
                      ],
                    },
                    {
                      text: 'Does anyone, including the people writing the law?',
                      leadsTo: [
                        { text: 'Who are they asking?' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
