/*
 * Stable civics questions from the USCIS 2025 Naturalization Civics Test.
 * Source: USCIS, "128 Civics Questions and Answers (2025 version)" (M-1778).
 * Current officials and state-specific answers are deliberately kept out of
 * this deck so that the cards do not go stale. Use the Current Officials
 * Worksheet in the manual for those questions.
 */
(function (root, factory) {
  const deck = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = deck;
  } else {
    root.CIVICS_DECK = deck;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  return {
    version: "2025",
    verified: "2026-12-10",
    officialSource:
      "https://www.uscis.gov/sites/default/files/document/questions-and-answers/2025-Civics-Test-128-Questions-and-Answers.pdf",
    updatesSource:
      "https://www.uscis.gov/citizenship/find-study-materials-and-resources/check-for-test-updates",
    note:
      "Starter deck of stable questions. The official bank has 128 questions. Check the USCIS Civics Test Updates page for current officials before your interview.",
    cards: [
      {
        n: 1,
        category: "Principles",
        question: "What is the form of government of the United States?",
        answers: ["Republic", "Constitution-based federal republic", "Representative democracy"]
      },
      {
        n: 2,
        category: "Principles",
        question: "What is the supreme law of the land?",
        answers: ["The U.S. Constitution"]
      },
      {
        n: 3,
        category: "Principles",
        question: "Name one thing the U.S. Constitution does.",
        answers: [
          "Forms the government",
          "Defines powers of government",
          "Defines the parts of government",
          "Protects the rights of the people"
        ]
      },
      {
        n: 4,
        category: "Principles",
        question:
          "The U.S. Constitution starts with the words \"We the People.\" What does \"We the People\" mean?",
        answers: [
          "Self-government",
          "Popular sovereignty",
          "Consent of the governed",
          "People should govern themselves",
          "An example of a social contract"
        ]
      },
      {
        n: 5,
        category: "Principles",
        question: "How are changes made to the U.S. Constitution?",
        answers: ["Amendments", "The amendment process"]
      },
      {
        n: 6,
        category: "Principles",
        question: "What does the Bill of Rights protect?",
        answers: [
          "The basic rights of Americans",
          "The basic rights of people living in the United States"
        ]
      },
      {
        n: 7,
        category: "Principles",
        question: "How many amendments does the U.S. Constitution have?",
        answers: ["Twenty-seven (27)"]
      },
      {
        n: 8,
        category: "Principles",
        question: "Why is the Declaration of Independence important?",
        answers: [
          "It says America is free from British control",
          "It says all people are created equal",
          "It identifies inherent rights",
          "It identifies individual freedoms"
        ]
      },
      {
        n: 9,
        category: "Principles",
        question: "What founding document said the American colonies were free from Britain?",
        answers: ["The Declaration of Independence"]
      },
      {
        n: 10,
        category: "Principles",
        question:
          "Name two important ideas from the Declaration of Independence and the U.S. Constitution.",
        answers: [
          "Equality",
          "Liberty",
          "Social contract",
          "Natural rights",
          "Limited government",
          "Self-government"
        ]
      },
      {
        n: 11,
        category: "Principles",
        question:
          "The words \"Life, Liberty, and the pursuit of Happiness\" are in what founding document?",
        answers: ["The Declaration of Independence"]
      },
      {
        n: 12,
        category: "Principles",
        question: "What is the economic system of the United States?",
        answers: ["Capitalism", "Free market economy"]
      },
      {
        n: 13,
        category: "Principles",
        question: "What is the rule of law?",
        answers: [
          "Everyone must follow the law",
          "Leaders must obey the law",
          "Government must obey the law",
          "No one is above the law"
        ]
      },
      {
        n: 14,
        category: "Principles",
        question: "Many documents influenced the U.S. Constitution. Name one.",
        answers: [
          "The Declaration of Independence",
          "The Articles of Confederation",
          "The Federalist Papers",
          "The Anti-Federalist Papers",
          "The Virginia Declaration of Rights",
          "The Fundamental Orders of Connecticut",
          "The Mayflower Compact",
          "The Iroquois Great Law of Peace"
        ]
      },
      {
        n: 15,
        category: "Government",
        question: "There are three branches of government. Why?",
        answers: [
          "So one part does not become too powerful",
          "Checks and balances",
          "Separation of powers"
        ]
      },
      {
        n: 16,
        category: "Government",
        question: "Name the three branches of government.",
        answers: [
          "Legislative, executive, and judicial",
          "Congress, the president, and the courts"
        ]
      },
      {
        n: 17,
        category: "Government",
        question: "The President of the United States is in charge of which branch of government?",
        answers: ["The executive branch"]
      },
      {
        n: 18,
        category: "Government",
        question: "What part of the federal government writes laws?",
        answers: ["The U.S. Congress", "The U.S. legislature", "The legislative branch"]
      },
      {
        n: 19,
        category: "Government",
        question: "What are the two parts of the U.S. Congress?",
        answers: ["The Senate and the House of Representatives"]
      },
      {
        n: 20,
        category: "Government",
        question: "Name one power of the U.S. Congress.",
        answers: ["Writes laws", "Declares war", "Makes the federal budget"]
      },
      {
        n: 21,
        category: "Government",
        question: "How many U.S. senators are there?",
        answers: ["One hundred (100)"]
      },
      {
        n: 22,
        category: "Government",
        question: "How long is a term for a U.S. senator?",
        answers: ["Six (6) years"]
      },
      {
        n: 24,
        category: "Government",
        question: "How many voting members are in the House of Representatives?",
        answers: ["Four hundred thirty-five (435)"]
      },
      {
        n: 25,
        category: "Government",
        question: "How long is a term for a member of the House of Representatives?",
        answers: ["Two (2) years"]
      },
      {
        n: 26,
        category: "Government",
        question: "Why do U.S. representatives serve shorter terms than U.S. senators?",
        answers: ["To more closely follow public opinion"]
      },
      {
        n: 27,
        category: "Government",
        question: "How many senators does each state have?",
        answers: ["Two (2)"]
      },
      {
        n: 28,
        category: "Government",
        question: "Why does each state have two senators?",
        answers: [
          "Equal representation for small states",
          "The Great Compromise (Connecticut Compromise)"
        ]
      },
      {
        n: 31,
        category: "Government",
        question: "Who does a U.S. senator represent?",
        answers: ["The citizens of their state", "The people of their state"]
      },
      {
        n: 32,
        category: "Government",
        question: "Who elects U.S. senators?",
        answers: ["Citizens from their state"]
      },
      {
        n: 33,
        category: "Government",
        question: "Who does a member of the House of Representatives represent?",
        answers: [
          "Citizens in their congressional district",
          "Citizens in their district",
          "People from their congressional district",
          "People in their district"
        ]
      },
      {
        n: 34,
        category: "Government",
        question: "Who elects members of the House of Representatives?",
        answers: ["Citizens from their congressional district"]
      },
      {
        n: 35,
        category: "Government",
        question: "Some states have more representatives than other states. Why?",
        answers: [
          "Because of the state's population",
          "Because they have more people",
          "Because some states have more people"
        ]
      },
      {
        n: 36,
        category: "Government",
        question: "The President of the United States is elected for how many years?",
        answers: ["Four (4) years"]
      },
      {
        n: 37,
        category: "Government",
        question: "The President of the United States can serve only two terms. Why?",
        answers: [
          "Because of the 22nd Amendment",
          "To keep the president from becoming too powerful"
        ]
      },
      {
        n: 40,
        category: "Government",
        question: "If the president can no longer serve, who becomes president?",
        answers: ["The Vice President of the United States"]
      },
      {
        n: 41,
        category: "Government",
        question: "Name one power of the president.",
        answers: [
          "Signs bills into law",
          "Vetoes bills",
          "Enforces laws",
          "Commander in Chief of the military",
          "Chief diplomat",
          "Appoints federal judges"
        ]
      },
      {
        n: 42,
        category: "Government",
        question: "Who is Commander in Chief of the U.S. military?",
        answers: ["The President of the United States"]
      },
      {
        n: 43,
        category: "Government",
        question: "Who signs bills to become laws?",
        answers: ["The President of the United States"]
      },
      {
        n: 44,
        category: "Government",
        question: "Who vetoes bills?",
        answers: ["The President of the United States"]
      },
      {
        n: 45,
        category: "Government",
        question: "Who appoints federal judges?",
        answers: ["The President of the United States"]
      },
      {
        n: 46,
        category: "Government",
        question: "The executive branch has many parts. Name one.",
        answers: ["The President", "The Cabinet", "Federal departments and agencies"]
      },
      {
        n: 47,
        category: "Government",
        question: "What does the President's Cabinet do?",
        answers: ["Advises the President of the United States"]
      },
      {
        n: 48,
        category: "Government",
        question: "What are two Cabinet-level positions?",
        answers: [
          "Attorney General",
          "Secretary of State",
          "Secretary of Defense (Secretary of War)",
          "Secretary of the Treasury",
          "Secretary of Homeland Security",
          "Secretary of Education",
          "Secretary of Labor",
          "Vice President"
        ]
      },
      {
        n: 49,
        category: "Government",
        question: "Why is the Electoral College important?",
        answers: [
          "It decides who is elected president",
          "It provides a compromise between the popular election of the president and congressional selection"
        ]
      },
      {
        n: 50,
        category: "Government",
        question: "What is one part of the judicial branch?",
        answers: ["The Supreme Court", "The federal courts"]
      },
      {
        n: 51,
        category: "Government",
        question: "What does the judicial branch do?",
        answers: [
          "Reviews laws",
          "Explains laws",
          "Resolves disputes about the law",
          "Decides if a law goes against the U.S. Constitution"
        ]
      },
      {
        n: 52,
        category: "Government",
        question: "What is the highest court in the United States?",
        answers: ["The Supreme Court"]
      },
      {
        n: 53,
        category: "Government",
        question: "How many seats are on the Supreme Court?",
        answers: ["Nine (9)"]
      },
      {
        n: 54,
        category: "Government",
        question: "How many Supreme Court justices are usually needed to decide a case?",
        answers: ["Five (5)"]
      },
      {
        n: 55,
        category: "Government",
        question: "How long do Supreme Court justices serve?",
        answers: ["For life", "A lifetime appointment", "Until retirement"]
      },
      {
        n: 56,
        category: "Government",
        question: "Supreme Court justices serve for life. Why?",
        answers: ["To be independent of politics", "To limit outside political influence"]
      },
      {
        n: 58,
        category: "Government",
        question: "Name one power that is only for the federal government.",
        answers: [
          "Print paper money",
          "Mint coins",
          "Declare war",
          "Create an army",
          "Make treaties",
          "Set foreign policy"
        ]
      },
      {
        n: 59,
        category: "Government",
        question: "Name one power that is only for the states.",
        answers: [
          "Provide schooling and education",
          "Provide protection (police)",
          "Provide safety (fire departments)",
          "Give a driver's license",
          "Approve zoning and land use"
        ]
      },
      {
        n: 60,
        category: "Government",
        question: "What is the purpose of the 10th Amendment?",
        answers: [
          "It states that powers not given to the federal government belong to the states or to the people"
        ]
      },
      {
        n: 63,
        category: "Rights",
        question:
          "There are four amendments to the U.S. Constitution about who can vote. Describe one of them.",
        answers: [
          "Citizens eighteen and older can vote",
          "You do not have to pay a poll tax to vote",
          "Any citizen can vote; women and men can vote",
          "A male citizen of any race can vote"
        ]
      },
      {
        n: 64,
        category: "Rights",
        question:
          "Who can vote in federal elections, run for federal office, and serve on a jury in the United States?",
        answers: ["Citizens", "Citizens of the United States", "U.S. citizens"]
      },
      {
        n: 65,
        category: "Rights",
        question: "What are three rights of everyone living in the United States?",
        answers: [
          "Freedom of expression",
          "Freedom of speech",
          "Freedom of assembly",
          "Freedom to petition the government",
          "Freedom of religion",
          "The right to bear arms"
        ]
      },
      {
        n: 66,
        category: "Rights",
        question: "What do we show loyalty to when we say the Pledge of Allegiance?",
        answers: ["The United States", "The flag"]
      },
      {
        n: 67,
        category: "Rights",
        question: "Name two promises that new citizens make in the Oath of Allegiance.",
        answers: [
          "Give up loyalty to other countries",
          "Defend the U.S. Constitution",
          "Obey the laws of the United States",
          "Serve in the military if needed",
          "Serve the nation if needed",
          "Be loyal to the United States"
        ]
      },
      {
        n: 68,
        category: "Rights",
        question: "How can people become United States citizens?",
        answers: [
          "Be born in the United States under the conditions set by the 14th Amendment",
          "Naturalize",
          "Derive citizenship under conditions set by Congress"
        ]
      },
      {
        n: 69,
        category: "Rights",
        question: "What are two examples of civic participation in the United States?",
        answers: [
          "Vote",
          "Run for office",
          "Join a political party",
          "Help with a campaign",
          "Join a civic group",
          "Join a community group",
          "Give an elected official your opinion",
          "Contact elected officials",
          "Support or oppose an issue or policy",
          "Write to a newspaper"
        ]
      },
      {
        n: 70,
        category: "Rights",
        question: "What is one way Americans can serve their country?",
        answers: [
          "Vote",
          "Pay taxes",
          "Obey the law",
          "Serve in the military",
          "Run for office",
          "Work for local, state, or federal government"
        ]
      },
      {
        n: 71,
        category: "Rights",
        question: "Why is it important to pay federal taxes?",
        answers: [
          "It is required by law",
          "All people pay to fund the federal government",
          "It is required by the U.S. Constitution (16th Amendment)",
          "It is a civic duty"
        ]
      },
      {
        n: 72,
        category: "Rights",
        question:
          "It is important for all men age 18 through 25 to register for the Selective Service. Name one reason why.",
        answers: ["It is required by law", "It is a civic duty", "It makes the draft fair if needed"]
      },
      {
        n: 73,
        category: "History",
        question: "The colonists came to America for many reasons. Name one.",
        answers: [
          "Freedom",
          "Political liberty",
          "Religious freedom",
          "Economic opportunity",
          "Escape persecution"
        ]
      },
      {
        n: 74,
        category: "History",
        question: "Who lived in America before the Europeans arrived?",
        answers: ["American Indians", "Native Americans"]
      },
      {
        n: 75,
        category: "History",
        question: "What group of people was taken and sold as slaves?",
        answers: ["Africans", "People from Africa"]
      },
      {
        n: 76,
        category: "History",
        question: "What war did the Americans fight to win independence from Britain?",
        answers: ["The American Revolution", "The Revolutionary War", "The War for American Independence"]
      },
      {
        n: 77,
        category: "History",
        question: "Name one reason why the Americans declared independence from Britain.",
        answers: [
          "High taxes",
          "Taxation without representation",
          "British soldiers stayed in Americans' houses",
          "They did not have self-government",
          "The Boston Massacre",
          "The Boston Tea Party (Tea Act)",
          "The Stamp Act",
          "The Sugar Act",
          "The Townshend Acts",
          "The Intolerable (Coercive) Acts"
        ]
      },
      {
        n: 78,
        category: "History",
        question: "Who wrote the Declaration of Independence?",
        answers: ["Thomas Jefferson"]
      },
      {
        n: 79,
        category: "History",
        question: "When was the Declaration of Independence adopted?",
        answers: ["July 4, 1776"]
      },
      {
        n: 80,
        category: "History",
        question: "The American Revolution had many important events. Name one.",
        answers: [
          "The Battle of Bunker Hill",
          "The Declaration of Independence",
          "Washington Crossing the Delaware (Battle of Trenton)",
          "The Battle of Saratoga",
          "Valley Forge",
          "The Battle of Yorktown (British surrender at Yorktown)"
        ]
      },
      {
        n: 81,
        category: "History",
        question: "There were 13 original states. Name five.",
        answers: [
          "New Hampshire",
          "Massachusetts",
          "Rhode Island",
          "Connecticut",
          "New York",
          "New Jersey",
          "Pennsylvania",
          "Delaware",
          "Maryland",
          "Virginia",
          "North Carolina",
          "South Carolina",
          "Georgia"
        ]
      },
      {
        n: 82,
        category: "History",
        question: "What founding document was written in 1787?",
        answers: ["The U.S. Constitution"]
      },
      {
        n: 83,
        category: "History",
        question:
          "The Federalist Papers supported the passage of the U.S. Constitution. Name one of the writers.",
        answers: ["James Madison", "Alexander Hamilton", "John Jay", "Publius"]
      },
      {
        n: 84,
        category: "History",
        question: "Why were the Federalist Papers important?",
        answers: [
          "They helped people understand the U.S. Constitution",
          "They supported passing the U.S. Constitution"
        ]
      },
      {
        n: 85,
        category: "History",
        question: "Benjamin Franklin is famous for many things. Name one.",
        answers: [
          "Founded the first free public libraries",
          "First Postmaster General of the United States",
          "Helped write the Declaration of Independence",
          "Inventor",
          "U.S. diplomat"
        ]
      },
      {
        n: 86,
        category: "History",
        question: "George Washington is famous for many things. Name one.",
        answers: [
          "Father of Our Country",
          "First president of the United States",
          "General of the Continental Army",
          "President of the Constitutional Convention"
        ]
      },
      {
        n: 87,
        category: "History",
        question: "Thomas Jefferson is famous for many things. Name one.",
        answers: [
          "Writer of the Declaration of Independence",
          "Third president of the United States",
          "Doubled the size of the United States (Louisiana Purchase)",
          "First Secretary of State",
          "Founded the University of Virginia",
          "Writer of the Virginia Statute on Religious Freedom"
        ]
      },
      {
        n: 88,
        category: "History",
        question: "James Madison is famous for many things. Name one.",
        answers: [
          "Father of the Constitution",
          "Fourth president of the United States",
          "President during the War of 1812",
          "One of the writers of the Federalist Papers"
        ]
      },
      {
        n: 89,
        category: "History",
        question: "Alexander Hamilton is famous for many things. Name one.",
        answers: [
          "First Secretary of the Treasury",
          "One of the writers of the Federalist Papers",
          "Helped establish the First Bank of the United States",
          "Aide to General George Washington",
          "Member of the Continental Congress"
        ]
      },
      {
        n: 90,
        category: "History",
        question: "What territory did the United States buy from France in 1803?",
        answers: ["The Louisiana Territory", "Louisiana"]
      },
      {
        n: 91,
        category: "History",
        question: "Name one war fought by the United States in the 1800s.",
        answers: ["The War of 1812", "The Mexican-American War", "The Civil War", "The Spanish-American War"]
      },
      {
        n: 92,
        category: "History",
        question: "Name the U.S. war between the North and the South.",
        answers: ["The Civil War"]
      },
      {
        n: 93,
        category: "History",
        question: "The Civil War had many important events. Name one.",
        answers: [
          "The Battle of Fort Sumter",
          "The Emancipation Proclamation",
          "The Battle of Vicksburg",
          "The Battle of Gettysburg",
          "Sherman's March",
          "The surrender at Appomattox",
          "The Battle of Antietam (Sharpsburg)",
          "Lincoln was assassinated"
        ]
      },
      {
        n: 94,
        category: "History",
        question: "Abraham Lincoln is famous for many things. Name one.",
        answers: [
          "Freed the slaves (Emancipation Proclamation)",
          "Saved or preserved the Union",
          "Led the United States during the Civil War",
          "16th president of the United States",
          "Delivered the Gettysburg Address"
        ]
      },
      {
        n: 95,
        category: "History",
        question: "What did the Emancipation Proclamation do?",
        answers: [
          "Freed the slaves",
          "Freed slaves in the Confederacy",
          "Freed slaves in the Confederate states",
          "Freed slaves in most Southern states"
        ]
      },
      {
        n: 96,
        category: "History",
        question: "What U.S. war ended slavery?",
        answers: ["The Civil War"]
      },
      {
        n: 97,
        category: "History",
        question:
          "What amendment says all persons born or naturalized in the United States, and subject to the jurisdiction thereof, are U.S. citizens?",
        answers: ["The 14th Amendment"]
      },
      {
        n: 98,
        category: "History",
        question: "When did all men get the right to vote?",
        answers: ["After the Civil War", "During Reconstruction", "With the 15th Amendment", "1870"]
      },
      {
        n: 99,
        category: "History",
        question: "Name one leader of the women's rights movement in the 1800s.",
        answers: [
          "Susan B. Anthony",
          "Elizabeth Cady Stanton",
          "Sojourner Truth",
          "Harriet Tubman",
          "Lucretia Mott",
          "Lucy Stone"
        ]
      },
      {
        n: 100,
        category: "History",
        question: "Name one war fought by the United States in the 1900s.",
        answers: [
          "World War I",
          "World War II",
          "The Korean War",
          "The Vietnam War",
          "The Persian Gulf War"
        ]
      },
      {
        n: 101,
        category: "History",
        question: "Why did the United States enter World War I?",
        answers: [
          "Because Germany attacked U.S. civilian ships",
          "To support the Allied Powers",
          "To oppose the Central Powers"
        ]
      },
      {
        n: 102,
        category: "History",
        question: "When did all women get the right to vote?",
        answers: ["1920", "After World War I", "With the 19th Amendment"]
      },
      {
        n: 103,
        category: "History",
        question: "What was the Great Depression?",
        answers: ["The longest economic recession in modern history"]
      },
      {
        n: 104,
        category: "History",
        question: "When did the Great Depression start?",
        answers: ["The Great Crash of 1929", "The stock market crash of 1929"]
      },
      {
        n: 105,
        category: "History",
        question: "Who was president during the Great Depression and World War II?",
        answers: ["Franklin Roosevelt"]
      },
      {
        n: 106,
        category: "History",
        question: "Why did the United States enter World War II?",
        answers: [
          "The bombing of Pearl Harbor",
          "Japan attacked Pearl Harbor",
          "To support the Allied Powers",
          "To oppose the Axis Powers"
        ]
      },
      {
        n: 107,
        category: "History",
        question: "Dwight Eisenhower is famous for many things. Name one.",
        answers: [
          "General during World War II",
          "President at the end of the Korean War",
          "34th president of the United States",
          "Signed the Federal-Aid Highway Act of 1956"
        ]
      },
      {
        n: 108,
        category: "History",
        question: "Who was the United States' main rival during the Cold War?",
        answers: ["The Soviet Union", "The USSR", "Russia"]
      },
      {
        n: 109,
        category: "History",
        question: "During the Cold War, what was one main concern of the United States?",
        answers: ["Communism", "Nuclear war"]
      },
      {
        n: 110,
        category: "History",
        question: "Why did the United States enter the Korean War?",
        answers: ["To stop the spread of communism"]
      },
      {
        n: 111,
        category: "History",
        question: "Why did the United States enter the Vietnam War?",
        answers: ["To stop the spread of communism"]
      },
      {
        n: 112,
        category: "History",
        question: "What did the civil rights movement do?",
        answers: ["Fought to end racial discrimination"]
      },
      {
        n: 113,
        category: "History",
        question: "Martin Luther King, Jr. is famous for many things. Name one.",
        answers: [
          "Fought for civil rights",
          "Worked for equality for all Americans",
          "Worked to ensure that people would not be judged by the color of their skin but by the content of their character"
        ]
      },
      {
        n: 114,
        category: "History",
        question: "Why did the United States enter the Persian Gulf War?",
        answers: ["To force the Iraqi military from Kuwait"]
      },
      {
        n: 115,
        category: "History",
        question: "What major event happened on September 11, 2001, in the United States?",
        answers: [
          "Terrorists attacked the United States",
          "Terrorists crashed planes into the World Trade Center in New York City",
          "Terrorists crashed a plane into the Pentagon in Arlington, Virginia",
          "Terrorists crashed a plane in a field in Pennsylvania"
        ]
      },
      {
        n: 116,
        category: "History",
        question: "Name one U.S. military conflict after the September 11, 2001, attacks.",
        answers: ["The Global War on Terror", "The War in Afghanistan", "The War in Iraq"]
      },
      {
        n: 117,
        category: "History",
        question: "Name one American Indian tribe in the United States.",
        answers: [
          "Apache",
          "Cherokee",
          "Cheyenne",
          "Choctaw",
          "Creek",
          "Hopi",
          "Lakota",
          "Mohawk",
          "Navajo",
          "Oneida",
          "Pueblo",
          "Seminole",
          "Sioux"
        ]
      },
      {
        n: 118,
        category: "History",
        question: "Name one example of an American innovation.",
        answers: [
          "The light bulb",
          "The automobile",
          "Skyscrapers",
          "The airplane",
          "The assembly line",
          "Landing on the moon",
          "The integrated circuit"
        ]
      },
      {
        n: 119,
        category: "Symbols",
        question: "What is the capital of the United States?",
        answers: ["Washington, D.C."]
      },
      {
        n: 120,
        category: "Symbols",
        question: "Where is the Statue of Liberty?",
        answers: ["New York Harbor", "Liberty Island", "New Jersey, near New York City", "On the Hudson River"]
      },
      {
        n: 121,
        category: "Symbols",
        question: "Why does the flag have 13 stripes?",
        answers: ["Because there were 13 original colonies", "The stripes represent the original colonies"]
      },
      {
        n: 122,
        category: "Symbols",
        question: "Why does the flag have 50 stars?",
        answers: ["Because there is one star for each state", "Because each star represents a state", "Because there are 50 states"]
      },
      {
        n: 123,
        category: "Symbols",
        question: "What is the name of the national anthem?",
        answers: ["The Star-Spangled Banner"]
      },
      {
        n: 124,
        category: "Symbols",
        question: "The Nation's first motto was \"E Pluribus Unum.\" What does that mean?",
        answers: ["Out of many, one", "We all become one"]
      },
      {
        n: 125,
        category: "Symbols",
        question: "What is Independence Day?",
        answers: [
          "A holiday to celebrate U.S. independence from Britain",
          "The country's birthday"
        ]
      },
      {
        n: 126,
        category: "Symbols",
        question: "Name three national U.S. holidays.",
        answers: [
          "New Year's Day",
          "Martin Luther King, Jr. Day",
          "Presidents Day (Washington's Birthday)",
          "Memorial Day",
          "Juneteenth",
          "Independence Day",
          "Labor Day",
          "Columbus Day",
          "Veterans Day",
          "Thanksgiving Day",
          "Christmas Day"
        ]
      },
      {
        n: 127,
        category: "Symbols",
        question: "What is Memorial Day?",
        answers: ["A holiday to honor soldiers who died in military service"]
      },
      {
        n: 128,
        category: "Symbols",
        question: "What is Veterans Day?",
        answers: [
          "A holiday to honor people in the U.S. military",
          "A holiday to honor people who have served in the U.S. military"
        ]
      }
    ]
  };
});
