module.exports = {
  book: "Cambridge Primary English Learner's Book 3 (2nd edition)",
  units: [
    { id: "eu1", num: 1, name: "Term 1 · Stories, instructions and poems", power: "Word Wizard", color: "#E23744", icon: "📚" },
    { id: "eu2", num: 2, name: "Term 2 · Myths, letters and plays", power: "Story Spinner", color: "#2F5BEA", icon: "🐉" },
    { id: "eu3", num: 3, name: "Term 3 · Adventures, facts and funny poems", power: "Pen Champion", color: "#17955A", icon: "🖋️" }
  ],
  chapters: [
    {
      id: "e1", unit: "eu1", title: "Story writing with Roald Dahl", emoji: "🍫",
      mission: "Meet Roald Dahl's characters and learn nouns, adjectives, verbs and speech marks.",
      cards: [
        ["🍫", "Roald Dahl", "Roald Dahl wrote Matilda, Danny the Champion of the World, Charlie and the Chocolate Factory and The Enormous Crocodile. His characters are funny, brave or wonderfully nasty!"],
        ["🏷️", "Nouns", "A noun names a person, place or thing: girl, factory, crocodile. Proper nouns name a particular one and start with a capital: Matilda, Singapore."],
        ["🎨", "Adjectives", "Adjectives describe nouns: an enormous, greedy crocodile. They help readers picture the setting and characters."],
        ["🏃", "Verbs", "A verb is a doing or being word: run, snap, is. Choose powerful verbs: 'crept' is better than 'went'."],
        ["💬", "Speech marks", "Spoken words go inside speech marks: “I'm hungry,” said the crocodile. Start a new line for a new speaker."]
      ],
      qs: [
        [1, "Roald Dahl", "Who wrote Matilda and The Enormous Crocodile?", ["Roald Dahl", "Enid Blyton", "Julia Donaldson", "Dr Seuss"], "Roald Dahl wrote both."],
        [1, "Roald Dahl", "In Charlie and the Chocolate Factory, who owns the factory?", ["Willy Wonka", "Charlie Bucket", "Miss Honey", "Danny"], "Willy Wonka owns the amazing chocolate factory."],
        [2, "Roald Dahl", "Matilda loves to…", ["Read books", "Eat crocodiles", "Make chocolate", "Fly planes"], "Matilda is a brilliant girl who reads lots of books."],
        [2, "Roald Dahl", "The Enormous Crocodile wants to eat…", ["Children", "Chocolate", "Grass", "Fish only"], "He has 'secret plans and clever tricks' to catch children, but the other animals stop him."],
        [1, "Nouns", "Which word is a noun?", ["Factory", "Quickly", "Green", "Jump"], "A factory is a thing (a place)."],
        [2, "Nouns", "Which word is a proper noun?", ["Matilda", "girl", "book", "school"], "Proper nouns name a particular person or place and start with a capital letter."],
        [1, "Adjectives", "Find the adjective: 'The greedy crocodile smiled.'", ["greedy", "crocodile", "smiled", "The"], "'Greedy' describes the crocodile."],
        [2, "Verbs", "Find the verb: 'Charlie opened the golden wrapper.'", ["opened", "Charlie", "golden", "wrapper"], "'Opened' is the action."],
        [2, "Verbs", "Which verb is the most powerful for a sneaky character?", ["crept", "went", "moved", "got"], "'Crept' shows the character moved slowly and quietly."],
        [2, "Speech marks", "Which sentence is punctuated correctly?", ["“Where is my book?” asked Matilda.", "Where is my book? “asked Matilda.”", "“Where is my book? asked Matilda.”", "Where “is my book” asked Matilda?"], "Only the spoken words go inside the speech marks, with the question mark inside too."],
        [3, "Speech marks", "When a new character starts speaking, you should…", ["Start a new line", "Use no punctuation", "Write in capitals", "Draw a picture"], "A new line for each new speaker makes dialogue clear."],
        [3, "Adjectives", "Which describes a SETTING, not a character?", ["The dark, gloomy forest", "The kind, gentle teacher", "The cheeky, clever boy", "The huge, grumpy giant"], "A setting is where a story happens."],
        [1, "Nouns", "'Crocodile' is a verb.", false, "Crocodile is a noun: it names an animal."],
        [3, "Story writing", "Put the parts of a story in order.", { order: ["Beginning: meet the characters and setting", "Problem: something goes wrong", "Events: characters try to fix it", "Ending: the problem is solved"] }, "Good stories have a beginning, problem, events and ending."],
        [2, "Adjectives", "Choose the best adjective: 'The ___ chocolate river flowed through the factory.'", ["creamy", "run", "slowly", "factory"], "'Creamy' is an adjective that describes the river."],
        [2, "Characters", "A word that describes a character's personality is…", ["brave", "table", "jump", "under"], "Brave tells us what someone is like."]
      ]
    },
    {
      id: "e2", unit: "eu1", title: "Let's have a party!", emoji: "🎉",
      mission: "Read and write invitations, recipes and instructions.",
      cards: [
        ["💌", "Invitations", "An invitation says WHO it's for, WHAT the event is, WHEN (date and time), WHERE and how to reply (RSVP)."],
        ["🍰", "Recipes", "A recipe has a title, a list of ingredients and equipment, and numbered steps (the method)."],
        ["❗", "Command verbs", "Instructions start with bossy (command) verbs: Mix, Pour, Cut, Fold, Stick."],
        ["🔢", "Sequencing words", "First, Next, Then, After that, Finally help readers follow the order."],
        ["✍️", "Adding -ing and -ed", "Most verbs just add -ing/-ed: jump → jumping, jumped. Drop the e: bake → baking. Double the last letter after a short vowel: hop → hopping, hopped."]
      ],
      qs: [
        [1, "Invitations", "What must an invitation include?", ["When and where the event is", "A long story", "A maths puzzle", "A map of the world"], "Guests need to know the date, time and place."],
        [2, "Invitations", "RSVP on an invitation means…", ["Please reply", "Bring a present", "Wear red", "Come early"], "It comes from French: 'Répondez s'il vous plaît' – please reply."],
        [1, "Command verbs", "Which word is a command verb?", ["Stir", "Happy", "Cake", "Slowly"], "'Stir the mixture' tells you what to do."],
        [2, "Recipes", "The list of food you need for a recipe is called the…", ["Ingredients", "Method", "Title", "Index"], "Ingredients are the foods you need."],
        [2, "Recipes", "The numbered steps in a recipe are called the…", ["Method", "Ingredients", "Glossary", "Contents"], "The method tells you what to do in order."],
        [2, "Sequencing words", "Which word shows the LAST step?", ["Finally", "First", "Next", "Then"], "'Finally' means at the end."],
        [3, "Sequencing words", "Put the instructions for a fruit cup in order.", { order: ["First, wash the fruit.", "Next, cut it into small pieces.", "Then, put the pieces in a cup.", "Finally, enjoy your snack!"] }, "Sequencing words show the order."],
        [2, "Adding -ing and -ed", "bake + ing = ?", ["baking", "bakeing", "bakking", "bakeng"], "Drop the e, then add -ing."],
        [2, "Adding -ing and -ed", "hop + ed = ?", ["hopped", "hoped", "hopd", "hopeed"], "Short vowel before one consonant: double it. (Hoped comes from hope!)"],
        [3, "Adding -ing and -ed", "Which is spelled correctly?", ["swimming", "swiming", "swimeing", "swimmming"], "swim → double the m → swimming."],
        [1, "Command verbs", "Instructions usually start with a command verb.", true, "Mix, cut, fold, place… they tell the reader what to do."],
        [2, "Instructions", "Why do instructions often have numbers or bullet points?", ["To make the steps easy to follow", "To look pretty only", "To make them longer", "To confuse readers"], "Numbers show the order clearly."],
        [3, "Invitations", "Which detail is MISSING? 'Come to Mei's birthday party at 12 Jurong Road. RSVP by Friday.'", ["The date and time", "The place", "Whose party it is", "How to reply"], "We don't know when the party is!"],
        [2, "Party games", "In a party game, 'Take turns to…' starts with which kind of verb?", ["A command verb", "An adjective", "A noun", "A pronoun"], "'Take' tells the players what to do."],
        [1, "Recipes", "Which item is equipment, not an ingredient?", ["A mixing bowl", "Flour", "Eggs", "Sugar"], "A bowl is a tool you use."]
      ]
    },
    {
      id: "e3", unit: "eu1", title: "Poems from around the world", emoji: "🌍",
      mission: "Enjoy poems from different cultures, with onomatopoeia, syllables and haiku.",
      cards: [
        ["🌍", "Poems from many places", "Poems in this unit come from the Caribbean, Japan, China and Africa: a poinciana tree, a hurricane, a thunder dragon, animal songs and cat haiku."],
        ["💥", "Onomatopoeia", "Words that sound like their meaning: crash, boom, sizzle, hiss, splash. Great for storm poems!"],
        ["👏", "Syllables", "Clap the beats in a word: but-ter-fly has 3 syllables. Cat has 1."],
        ["🌸", "Haiku", "A haiku is a Japanese poem with 3 lines: 5 syllables, then 7, then 5. It often describes nature or a moment."],
        ["🏷️", "Noun phrases", "A noun phrase is a group of words around a noun: 'the bright red poinciana flowers'."]
      ],
      qs: [
        [1, "Onomatopoeia", "Which word is onomatopoeia?", ["Boom", "Tree", "Happy", "Under"], "'Boom' sounds like the noise it describes."],
        [2, "Onomatopoeia", "Which onomatopoeia fits a storm poem best?", ["Crash", "Whisper", "Tick", "Meow"], "Thunder crashes!"],
        [1, "Syllables", "How many syllables in 'butterfly'?", "3", "but-ter-fly."],
        [2, "Syllables", "How many syllables in 'hurricane'?", "3", "hur-ri-cane."],
        [2, "Haiku", "A haiku has how many lines?", "3", "Three short lines."],
        [3, "Haiku", "What is the syllable pattern of a haiku?", ["5, 7, 5", "7, 5, 7", "3, 3, 3", "10, 10, 10"], "5 syllables, then 7, then 5."],
        [2, "Haiku", "Haiku poems come from…", ["Japan", "India", "Brazil", "Egypt"], "Haiku is a Japanese form of poetry."],
        [2, "Noun phrases", "Which is an expanded noun phrase?", ["the bright red flowers", "flowers", "ran fast", "very"], "Adjectives add detail around the noun 'flowers'."],
        [3, "Poems from many places", "In some Chinese stories, thunder is imagined as a great…", ["Dragon", "Mouse", "Teapot", "Bicycle"], "Dragons are powerful in Chinese culture, like thunder."],
        [1, "Poems", "Poems always have to rhyme.", false, "Many poems, like haiku, don't rhyme at all."],
        [3, "Syllables", "Which line has exactly 5 syllables?", ["The cat sleeps all day", "The cat sleeps", "A very sleepy cat naps", "Cat"], "The-cat-sleeps-all-day = 5."],
        [2, "Verb endings", "Which is correct?", ["The wind was howling.", "The wind was howlling.", "The wind was howleing.", "The wind was howl."], "howl + ing = howling."],
        [2, "Performing poems", "When you perform a poem, you should…", ["Speak clearly and use expression", "Whisper so no one hears", "Read as fast as possible", "Turn your back to the audience"], "Expression and clear voices bring poems alive."],
        [3, "Onomatopoeia", "Which line uses onomatopoeia?", ["The rain went pitter-patter on the roof.", "The rain was very heavy.", "I like the rain.", "Rain falls from clouds."], "'Pitter-patter' imitates the sound of rain."]
      ]
    },
    {
      id: "e4", unit: "eu2", title: "Myths and legends", emoji: "🐉",
      mission: "Explore myths and legends like Mulan and Sinbad, with pronouns, suffixes and paragraphs.",
      cards: [
        ["🔥", "Myths", "Myths are very old stories that explain how something came to be, often with gods or magic, like how Bear lost fire."],
        ["⚔️", "Legends", "Legends are stories about heroes that may be partly true, like Mulan, who bravely took her father's place in the army."],
        ["🦅", "Sinbad and the Roc", "Sinbad the Sailor met a giant bird called a Roc on one of his adventures across the seas."],
        ["👤", "Pronouns", "Pronouns replace nouns so we don't repeat them: Mulan → she, Sinbad → he, the birds → they."],
        ["➕", "Suffixes and paragraphs", "A suffix is added to the end of a word: brave → bravely, care → careful. Start a new paragraph for a new time, place or event."]
      ],
      qs: [
        [1, "Myths", "A myth is…", ["An old story that explains something, often with magic", "A shopping list", "A true news report", "A recipe"], "Myths explain the world in a magical way."],
        [2, "Legends", "Mulan took her father's place in the…", ["Army", "Kitchen", "School", "Circus"], "She disguised herself to protect her old father."],
        [2, "Legends", "How is a legend different from a myth?", ["A legend is about a hero and may be partly true", "Legends are always funny", "Legends have no characters", "Legends are poems only"], "Legends often grow from real people or events."],
        [2, "Sinbad and the Roc", "In the Sinbad story, a Roc is a…", ["Giant bird", "Small fish", "Kind of boat", "Magic ring"], "The Roc is so big it could carry an elephant!"],
        [1, "Pronouns", "Which word is a pronoun?", ["She", "Mulan", "Brave", "Sword"], "'She' replaces a noun."],
        [2, "Pronouns", "Replace the underlined noun: 'Sinbad sailed away. Sinbad was brave.'", ["He", "It", "They", "We"], "'He was brave' avoids repeating 'Sinbad'."],
        [2, "Suffixes", "brave + ly = ?", ["bravely", "bravly", "braveley", "bravelly"], "Just add -ly."],
        [2, "Suffixes", "Which word has a suffix?", ["careful", "care", "cat", "under"], "-ful is a suffix meaning 'full of'."],
        [3, "Suffixes", "happy + ness = ?", ["happiness", "happyness", "happness", "happinness"], "Change y to i before adding -ness."],
        [2, "Paragraphs", "When should you start a new paragraph?", ["When the time, place or event changes", "After every word", "Only at the very end", "Never"], "Paragraphs organise a story into chunks."],
        [3, "Multi-clause sentences", "Which joining word fits? 'Mulan was scared ___ she was very brave.'", ["but", "and so", "because then", "or"], "'But' shows a contrast."],
        [3, "Contractions", "What is the contraction of 'do not'?", ["don't", "dont", "do'nt", "don't't"], "The apostrophe replaces the missing 'o'."],
        [1, "Myths", "Myths have been passed down for many, many years.", true, "They were told aloud long before they were written down."],
        [2, "Contractions", "'It's a giant bird!' – what does 'it's' mean?", ["It is", "It has got", "Its own", "It was"], "It's = it is."],
        [3, "Retellings", "Two writers tell the same legend differently. This is called a…", ["Retelling", "Recipe", "Dictionary", "Timetable"], "Retellings may change details, but the main story stays."]
      ]
    },
    {
      id: "e5", unit: "eu2", title: "Writing to each other", emoji: "✉️",
      mission: "Write emails, postcards and letters, formal and informal.",
      cards: [
        ["✉️", "Parts of a letter", "Address and date at the top, a greeting (Dear…), the body in paragraphs, and a closing (Love from / Yours sincerely) and name."],
        ["😊", "Informal", "To friends and family: chatty language and contractions: 'Hi Arturo! Guess what? I'm…'"],
        ["🎩", "Formal", "To people you don't know or for complaints: polite, full words: 'I am writing to inform you…' and 'Yours faithfully'."],
        ["📧", "Emails and postcards", "Emails need a clear subject line. Postcards are short notes from a trip, with the address on the right."],
        ["🔁", "Synonyms and homophones", "Synonyms mean the same: happy, glad, joyful. Homophones sound the same but differ: there/their/they're, to/too/two."]
      ],
      qs: [
        [1, "Parts of a letter", "A letter usually begins with a greeting like…", ["Dear Aunty Sonia,", "The end.", "Once upon a time", "Ingredients:"], "'Dear…' is the usual greeting."],
        [2, "Formal", "Which closing suits a formal letter of complaint?", ["Yours faithfully,", "Love and hugs,", "See ya!", "Bye bye!"], "Formal letters use polite closings."],
        [2, "Informal", "Which sentence is informal?", ["Hey! Can't wait to see you!", "I am writing to request information.", "Please find attached the report.", "I would be grateful for a reply."], "Chatty language and contractions are informal."],
        [2, "Emails and postcards", "Why does an email need a subject line?", ["So the reader knows what it is about", "To make it longer", "To add a picture", "It doesn't"], "The subject line is a short summary."],
        [1, "Synonyms", "Which word is a synonym for 'happy'?", ["glad", "sad", "angry", "tired"], "Glad means the same as happy."],
        [2, "Synonyms", "A synonym for 'sad' is…", ["unhappy", "cheerful", "joyful", "excited"], "Unhappy means sad."],
        [2, "Homophones", "Choose the right word: 'The children put on ___ shoes.'", ["their", "there", "they're", "the're"], "'Their' means belonging to them."],
        [2, "Homophones", "Choose: 'I have ___ sisters.'", ["two", "to", "too", "tow"], "'Two' is the number 2."],
        [3, "Homophones", "Choose: 'This tea is ___ hot!'", ["too", "two", "to", "toe"], "'Too' means 'more than enough' (or 'also')."],
        [2, "Punctuation", "Which is punctuated correctly?", ["Dear Mrs Sabella,", "dear mrs sabella", "Dear mrs Sabella.", "Dear, Mrs Sabella"], "Capital letters for names and a comma after the greeting."],
        [3, "Formal", "Mrs Sabella writes a letter of complaint. Which sentence fits best?", ["I am disappointed that my parcel arrived broken.", "My parcel's totally smashed, lol!", "Whatever, I don't care.", "Hiya, cool parcel!"], "Formal letters are polite and clear."],
        [1, "Emails and postcards", "A postcard is usually short.", true, "There's only a little space for the message."],
        [3, "Prepositions", "Find the preposition: 'The letter is under the mat.'", ["under", "letter", "is", "mat"], "Prepositions show where something is."],
        [2, "Recounts", "Letters about a trip are usually written in the…", ["Past tense", "Future tense only", "Command form", "Question form only"], "A recount tells what already happened."]
      ]
    },
    {
      id: "e6", unit: "eu2", title: "Bringing stories alive: playscripts", emoji: "🎭",
      mission: "Read and write playscripts based on 'Four Clever Brothers'.",
      cards: [
        ["🎭", "What is a playscript?", "A playscript is a story written to be acted. It shows the characters' names and what each one says."],
        ["📜", "Parts of a playscript", "Title, cast list (characters), scene settings, the character's name before each line, and stage directions."],
        ["🎬", "Stage directions", "Stage directions tell actors what to do and how to speak. They are often in brackets and italics: (sadly, walking away)."],
        ["🚫", "No speech marks", "Playscripts do not use speech marks. The name and a colon show who speaks: BROTHER 1: Look!"],
        ["🔤", "Hard c and soft c", "C sounds like k before a, o, u (cat, cot, cup), and like s before e, i, y (city, cell, cycle)."]
      ],
      qs: [
        [1, "What is a playscript?", "A playscript is written to be…", ["Acted out", "Eaten", "Posted as a letter", "Sung only"], "Actors perform playscripts."],
        [2, "Parts of a playscript", "The list of characters at the start of a play is the…", ["Cast list", "Index", "Recipe", "Glossary"], "The cast list shows who is in the play."],
        [2, "Stage directions", "In a playscript, '(whispering)' is a…", ["Stage direction", "Character", "Title", "Speech mark"], "It tells the actor how to speak."],
        [2, "No speech marks", "Which line is written like a playscript?", ["KING: Who will rescue my daughter?", "“Who will rescue my daughter?” asked the king.", "The king asked who would rescue his daughter.", "King, who will rescue daughter"], "Name, colon, then the words. No speech marks."],
        [1, "No speech marks", "Playscripts use speech marks for every line.", false, "The character's name and a colon show who is speaking."],
        [2, "Hard c and soft c", "In which word does 'c' sound like 's'?", ["city", "cat", "cup", "cot"], "C before i makes a soft 's' sound."],
        [2, "Hard c and soft c", "In which word does 'c' sound like 'k'?", ["cake", "circle", "cycle", "cell"], "C before a makes a hard 'k' sound."],
        [3, "Hard c and soft c", "How many SOFT c sounds are in 'circus'?", "1", "cir- is soft (before i); -cus is hard (before u)."],
        [3, "Story to play", "When turning a story into a playscript, what happens to the narrator's descriptions?", ["They become stage directions or scene settings", "They are shouted by the actors", "They are deleted always", "They become the title"], "Description turns into directions for the actors."],
        [2, "Four Clever Brothers", "Four Clever Brothers is a…", ["Traditional tale", "Recipe", "Science report", "Poem about fruit"], "It's a traditional tale about brothers who each learn a special skill."],
        [3, "Traditional tales", "Traditional tales usually…", ["Were told aloud for many years and have a lesson", "Are brand new", "Have no characters", "Are true news"], "They are passed down through generations."],
        [2, "Performing", "Why do actors read through a playscript together first?", ["To practise speaking in character", "To eat lunch", "To change the title", "To write a recipe"], "A read-through helps everyone learn their parts."]
      ]
    },
    {
      id: "e7", unit: "eu3", title: "Going on an adventure", emoji: "🧭",
      mission: "Read adventure stories like Dragon Boy and Alfie Small, and use similes and the past tense.",
      cards: [
        ["🗺️", "Adventure stories", "Adventures have exciting journeys, danger, brave characters and cliffhangers that make you want to read on."],
        ["🦁", "Similes", "A simile compares using 'like' or 'as': as brave as a lion, eyes like stars."],
        ["⏮️", "Irregular past tense", "Some verbs don't add -ed: run → ran, go → went, see → saw, catch → caught, fly → flew."],
        ["🚪", "Sentence openers", "Start sentences in different ways: Suddenly, Without warning, Deep in the forest, Slowly…"],
        ["🔤", "Prefixes", "A prefix goes at the start of a word and changes its meaning: un + happy = unhappy, re + do = redo, dis + agree = disagree."]
      ],
      qs: [
        [1, "Similes", "Which is a simile?", ["As fast as a cheetah", "The cheetah runs", "A fast cheetah", "Cheetahs are cats"], "It compares using 'as'."],
        [2, "Similes", "Complete the simile: 'As cold as…'", ["ice", "fire", "the sun", "soup"], "Ice is very cold."],
        [2, "Irregular past tense", "What is the past tense of 'run'?", ["ran", "runned", "runs", "running"], "Run is irregular: ran."],
        [2, "Irregular past tense", "What is the past tense of 'catch'?", ["caught", "catched", "cought", "catching"], "Catch → caught."],
        [2, "Irregular past tense", "'Yesterday the dragon ___ over the mountains.'", ["flew", "flied", "flyed", "flys"], "Fly → flew."],
        [2, "Prefixes", "un + kind = ?", ["unkind", "kindun", "unkid", "inkind"], "'Un-' means 'not'."],
        [2, "Prefixes", "Which prefix makes 'agree' mean the opposite?", ["dis", "un", "re", "pre"], "Disagree means not agree."],
        [3, "Prefixes", "What does 're-' mean in 'rebuild'?", ["Again", "Not", "Before", "Under"], "Rebuild = build again."],
        [2, "Sentence openers", "Which is the most exciting opener for an adventure?", ["Suddenly,", "And", "The", "Then then"], "'Suddenly' builds tension."],
        [3, "Adventure stories", "A cliffhanger is…", ["An exciting ending that leaves you wondering what happens next", "A rock climber", "A boring ending", "A list of characters"], "Cliffhangers keep readers hooked."],
        [1, "Adventure stories", "Adventure stories often include danger and brave characters.", true, "That's what makes them exciting!"],
        [2, "Punctuating speech", "Which is correct?", ["“Run!” shouted Alfie.", "“Run! shouted Alfie.”", "Run!” shouted Alfie.", "“Run” shouted! Alfie."], "Spoken words and the ! go inside the speech marks."],
        [3, "Character portraits", "Which sentence shows a character is nervous, without saying 'nervous'?", ["His hands shook and he bit his lip.", "He was nervous.", "He had a blue shirt.", "He lived in a house."], "Show, don't tell: actions reveal feelings."],
        [2, "Book reviews", "A book review should include…", ["Your opinion and reasons", "Only the price", "A recipe", "The author's phone number"], "Say what you thought and why."]
      ]
    },
    {
      id: "e8", unit: "eu3", title: "Wonderful world: information texts", emoji: "🌏",
      mission: "Find facts using contents pages and indexes, and spot facts versus opinions.",
      cards: [
        ["📖", "Non-fiction", "Information texts give facts. They have headings, sub-headings, pictures with captions, fact boxes and glossaries."],
        ["📑", "Contents page", "A contents page is at the front. It lists chapters in page order."],
        ["🔤", "Index", "An index is at the back. It lists topics in alphabetical order with page numbers."],
        ["✅", "Fact or opinion?", "A fact can be checked: 'Singapore is an island.' An opinion is what someone thinks: 'Singapore is the best place to live.'"],
        ["🔗", "Connectives and conditionals", "Connectives join ideas: because, so, although. Conditional sentences use 'if': If it rains, we will stay inside."]
      ],
      qs: [
        [1, "Contents page", "Where is the contents page in a book?", ["At the front", "At the back", "In the middle", "On the spine"], "Contents pages are at the start."],
        [2, "Index", "An index lists topics in…", ["Alphabetical order", "Page order only", "Order of size", "Random order"], "A to Z makes finding topics fast."],
        [2, "Index", "Where is the index in a book?", ["At the back", "At the front", "On page 1", "On the cover"], "Indexes are at the end."],
        [1, "Fact or opinion?", "'Singapore is an island.' This is a…", ["Fact", "Opinion"], "It can be checked on a map."],
        [2, "Fact or opinion?", "'Durians are the most delicious fruit.' This is a…", ["Opinion", "Fact"], "Some people love durians; others don't!"],
        [2, "Non-fiction", "Words in a glossary are explained in…", ["Alphabetical order", "Size order", "Colour order", "Any order"], "A glossary is like a mini dictionary."],
        [2, "Non-fiction", "A caption is…", ["Words that explain a picture", "The book's title", "A chapter", "A full stop"], "Captions sit next to photos and diagrams."],
        [3, "Index", "You want to find 'kangaroos'. In the index, which comes just before it?", ["jellyfish", "lions", "zebras", "monkeys"], "j comes before k in the alphabet."],
        [2, "Connectives", "Choose the connective: 'We wore hats ___ it was sunny.'", ["because", "but", "or", "although"], "'Because' gives the reason."],
        [3, "Conditional sentences", "Which is a conditional sentence?", ["If it rains, the match will stop.", "It is raining.", "The match stopped.", "Rain is wet."], "Conditionals use 'if' to show something depends on something else."],
        [1, "Non-fiction", "Information texts are mostly about made-up characters.", false, "That's fiction. Information texts give real facts."],
        [3, "Skimming and scanning", "Scanning a page means…", ["Looking quickly for a particular word or fact", "Reading every word slowly", "Drawing a picture", "Reading backwards"], "Scan to find; read carefully to understand."],
        [2, "Facts", "Which fact is about Australia?", ["Kangaroos live there.", "It is the best country.", "It is too hot.", "Everyone should go there."], "The others are opinions."],
        [3, "Seasons", "In the Caribbean there is a rainy season and a dry season. In Singapore, the wet monsoon months are usually…", ["November to January", "June only", "Never", "Every Tuesday"], "The North-East Monsoon brings heavy rain from around November."]
      ]
    },
    {
      id: "e9", unit: "eu3", title: "Laughing allowed: funny poems", emoji: "😂",
      mission: "Giggle through limericks, shape poems, puns and calligrams.",
      cards: [
        ["😂", "Limericks", "A limerick is a 5-line funny poem. Lines 1, 2 and 5 rhyme; lines 3 and 4 are short and rhyme with each other (AABBA)."],
        ["🪁", "Shape poems", "A shape poem is written in the shape of its subject, like a poem about a kite shaped like a kite."],
        ["🔠", "Calligrams", "In a calligram the letters look like the word's meaning: SHAKY letters for 'shaky', tall letters for 'tall'."],
        ["😜", "Puns", "A pun is a joke using a word with two meanings: 'Why did the bicycle fall over? It was two tyred.'"],
        ["🧠", "Mnemonics", "A mnemonic helps you remember: 'Big Elephants Can Always Understand Small Elephants' spells BECAUSE."]
      ],
      qs: [
        [1, "Limericks", "How many lines does a limerick have?", "5", "Limericks have five lines."],
        [2, "Limericks", "What is the rhyme pattern of a limerick?", ["AABBA", "ABAB", "AAAA", "ABCD"], "Lines 1, 2, 5 rhyme; lines 3 and 4 rhyme."],
        [2, "Limericks", "Limericks are usually…", ["Funny", "Sad", "Scary", "Instructions"], "Limericks are silly, funny poems."],
        [2, "Shape poems", "A poem about a kite written in the shape of a kite is a…", ["Shape poem", "Limerick", "Haiku", "Recipe"], "The words make the picture."],
        [2, "Puns", "'The bicycle fell over because it was two tyred.' This joke is a…", ["Pun", "Simile", "Haiku", "Recipe"], "'Two tyred' sounds like 'too tired'."],
        [2, "Mnemonics", "'Big Elephants Can Always Understand Small Elephants' helps you spell…", ["because", "beautiful", "elephant", "small"], "Take the first letters: B-E-C-A-U-S-E."],
        [3, "Calligrams", "In a calligram, the word 'BIG' might be written…", ["In huge letters", "In tiny letters", "Upside down only", "In a list"], "The look of the letters shows the meaning."],
        [1, "Rhyme", "Which word rhymes with 'beard'?", ["feared", "bread", "bird", "bear"], "Beard and feared share the same ending sound."],
        [3, "Puns", "Why is this a pun? 'I'm reading a book about glue. I can't put it down!'", ["'Can't put it down' means both 'very exciting' and 'stuck'", "Glue is a fruit", "Books are heavy", "It rhymes"], "Puns play on double meanings."],
        [2, "Reviews", "A good poem review says…", ["What you liked and why", "Only the number of lines", "Nothing at all", "The poet's address"], "Give your opinion with reasons."],
        [1, "Performing poems", "Funny poems are fun to perform with expression.", true, "Timing and expression make the jokes land!"],
        [3, "Limericks", "Which pair of lines in a limerick are SHORTER?", ["Lines 3 and 4", "Lines 1 and 2", "Lines 1 and 5", "Line 5 only"], "Lines 3 and 4 are shorter and bouncier."]
      ]
    }
  ]
};
