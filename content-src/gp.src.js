module.exports = {
  book: "Cambridge Primary Global Perspectives Learner's Skills Book 3",
  units: [
    { id: "gu1", num: 1, name: "Our world, our choices", power: "World Changer", color: "#0E9AA7", icon: "🌏" }
  ],
  chapters: [
    {
      id: "g1", unit: "gu1", title: "How do we travel to school?", emoji: "🚌",
      mission: "Research how people travel, compare choices and think about safety and the planet.",
      cards: [
        ["🚶", "Ways to travel", "Walking, cycling, bus, MRT, car, school bus, scooter. Each way has good points and problems."],
        ["🌱", "Better for the planet", "Walking, cycling and public transport (buses, MRT) make less pollution than everyone driving cars."],
        ["🦺", "Staying safe", "Use pedestrian crossings, wait for the green man, look both ways, and wear a helmet when cycling."],
        ["🔎", "Research skill", "Ask a question, collect information (surveys, tally charts, interviews), then look for patterns."],
        ["🤔", "Different views", "People choose different ways for different reasons: distance, cost, time, safety. Listen to other views."]
      ],
      qs: [
        [1, "Ways to travel", "Which way to school makes NO pollution?", ["Walking", "Car", "Taxi", "Motorbike"], "Walking uses only your own energy."],
        [2, "Better for the planet", "Why is taking the MRT better for the planet than everyone driving?", ["One train carries many people, so less fuel per person", "Trains are faster than light", "Cars are not real", "MRT trains run on water"], "Sharing transport means less pollution per person."],
        [1, "Staying safe", "Where is the safest place to cross the road?", ["At a pedestrian crossing", "Between parked cars", "Around a bend", "Anywhere you like"], "Crossings and traffic lights keep you safe."],
        [2, "Research skill", "Your class wants to know how pupils travel to school. What's the best way to find out?", ["Do a survey with a tally chart", "Guess", "Ask only one friend", "Look at the sky"], "A survey collects data from many people."],
        [2, "Different views", "Why might a family choose a car even though buses exist?", ["They live far from a bus stop or carry heavy things", "Cars are always greener", "Buses are illegal", "They don't like the colour of buses"], "People have different needs and reasons."],
        [1, "Staying safe", "You should wear a helmet when cycling.", true, "Helmets protect your head."],
        [3, "Research skill", "Survey results: walk 8, bus 12, car 6, MRT 4. Which is most common?", ["Bus", "Walk", "Car", "MRT"], "12 is the biggest number."],
        [3, "Evaluation", "Which source is most reliable for bus times?", ["The official bus app or timetable", "A rumour from a friend", "A cartoon", "A guess"], "Official sources are checked and updated."],
        [2, "Better for the planet", "Which is a way to reduce traffic jams near school?", ["Walk, cycle or carpool", "Everyone drives separately", "Honk more", "Leave cars running"], "Fewer cars means fewer jams."],
        [3, "Reflection", "After the project, reflecting means…", ["Thinking about what you learned and what you could do better", "Looking in a mirror", "Forgetting it", "Copying a friend"], "Reflection helps you improve next time."],
        [2, "Ways to travel", "In Singapore, the ez-link card is used to…", ["Pay for bus and MRT rides", "Open the school gate", "Buy a car", "Charge a phone"], "It's a fare card for public transport."]
      ]
    },
    {
      id: "g2", unit: "gu1", title: "Can we help children to eat well?", emoji: "🥗",
      mission: "Investigate healthy eating, plan balanced meals and share ideas with others.",
      cards: [
        ["🍽️", "My Healthy Plate", "Singapore's Health Promotion Board guide: fill half your plate with fruit and vegetables, a quarter with wholegrains (brown rice), a quarter with protein (fish, tofu, egg)."],
        ["💧", "Drinks", "Water is the best drink. Sugary drinks (bubble tea, soft drinks) should be rare treats."],
        ["🍟", "Everyday vs sometimes", "Fruit, vegetables and wholegrains are everyday foods. Chips, sweets and fried food are sometimes foods."],
        ["🌎", "Food around the world", "Families eat different foods: nasi lemak, idli, dim sum, pasta. Every culture can make healthy choices."],
        ["🤝", "Collaboration", "Working in a group: share jobs, listen to everyone, take turns, and agree on a plan."]
      ],
      qs: [
        [1, "My Healthy Plate", "How much of your plate should be fruit and vegetables?", ["Half", "A tiny bit", "None", "All of it"], "My Healthy Plate: half fruit and vegetables."],
        [1, "Drinks", "The healthiest everyday drink is…", ["Water", "Bubble tea", "Soft drink", "Syrup drink"], "Water has no sugar."],
        [2, "My Healthy Plate", "Which is a wholegrain?", ["Brown rice", "Sugar", "Butter", "Cola"], "Brown rice keeps the healthy outer layer of the grain."],
        [2, "Everyday vs sometimes", "Which is a 'sometimes' food?", ["Potato chips", "Apples", "Broccoli", "Brown rice"], "Chips are high in fat and salt."],
        [2, "My Healthy Plate", "Which food gives protein?", ["Fish", "Cucumber", "Lettuce", "Watermelon"], "Fish, eggs, tofu, beans and meat give protein for growing."],
        [1, "Everyday vs sometimes", "It's fine to drink sugary drinks every day.", false, "Too much sugar harms teeth and health."],
        [3, "Research skill", "You want to know which fruits classmates like. Which question is clearest?", ["Which ONE fruit do you like best: apple, banana, mango or papaya?", "Do you like food?", "Fruit?", "What's your favourite thing?"], "Clear questions give useful answers."],
        [3, "Communication", "To persuade the canteen to sell more fruit, which is most convincing?", ["A poster with survey results showing many pupils want fruit", "Shouting", "A secret note", "Doing nothing"], "Evidence makes your message stronger."],
        [2, "Collaboration", "In good group work, everyone should…", ["Share ideas and listen", "Let one person do everything", "Talk at the same time", "Work alone"], "Collaboration means working together."],
        [2, "Food around the world", "Healthy eating is only possible with Western food.", false, "Every culture's food can be made healthy, like steamed fish, idli or vegetable soup."],
        [3, "Evaluation", "A juice advert says 'Our juice is the healthiest drink ever!' What should you think?", ["It may be an opinion; check the sugar on the label", "It must be true", "Adverts never lie", "Juice is the same as water"], "Adverts try to sell. Check facts like sugar content."],
        [2, "Reading labels", "A food label can tell you…", ["How much sugar and salt is inside", "Who will eat it", "Tomorrow's weather", "The shop's opening hours only"], "Labels show nutrition information."]
      ]
    },
    {
      id: "g3", unit: "gu1", title: "Can we learn outside school?", emoji: "🌳",
      mission: "Explore learning in parks, museums, kitchens and libraries, and share your experiences.",
      cards: [
        ["🌳", "Learning everywhere", "We learn at parks, beaches, museums, libraries, markets, kitchens, and from family and community members."],
        ["🏛️", "Places in Singapore", "The Science Centre, Gardens by the Bay, the National Museum, the zoo and public libraries are great places to learn."],
        ["👵", "Learning from people", "Grandparents, neighbours and community helpers can teach us cooking, crafts, languages and stories."],
        ["📝", "Recording learning", "Take notes, draw sketches, take photos or keep a journal to remember what you discovered."],
        ["🪞", "Reflection", "Ask yourself: What did I learn? How did I learn it? What else do I want to find out?"]
      ],
      qs: [
        [1, "Learning everywhere", "Can we learn things outside school?", ["Yes, everywhere: parks, museums, home", "No, never", "Only at night", "Only from TV"], "Learning happens everywhere!"],
        [2, "Places in Singapore", "Where could you learn about plants from around the world?", ["Gardens by the Bay", "A car park", "A cinema", "A bus stop"], "It has huge domes with plants from many climates."],
        [2, "Learning from people", "Your grandmother teaches you to make kolam patterns. This is learning from…", ["Family and culture", "A robot", "A textbook only", "Nobody"], "Family members share skills and traditions."],
        [2, "Recording learning", "What is a good way to remember what you learned on a museum trip?", ["Keep notes, sketches or photos in a journal", "Forget it", "Only buy a toy", "Sleep on the bus"], "Recording helps you remember and share."],
        [1, "Places in Singapore", "Public libraries let you borrow books for free.", true, "Libraries are great places to learn."],
        [3, "Reflection", "Which is a good reflection question?", ["What did I learn and how could I find out more?", "Where is lunch?", "Is it raining?", "How tall is my friend?"], "Reflection is thinking about your own learning."],
        [3, "Research skill", "You want to compare learning in a park and in a museum. What should you do?", ["List what you learned at each and compare", "Only visit one", "Guess", "Copy the internet"], "Comparing needs information from both."],
        [2, "Safety", "On a trip outside school, you should…", ["Stay with your group and follow the adult's rules", "Wander off alone", "Talk to strangers", "Run ahead"], "Staying together keeps everyone safe."],
        [2, "Learning everywhere", "Helping to cook at home can teach you…", ["Measuring, following steps and healthy eating", "Nothing", "Only washing up", "How to fly"], "Cooking uses maths, reading and science!"],
        [2, "Communication", "Sharing your learning with the class could be done by…", ["Giving a short talk with pictures", "Keeping it secret", "Whispering to yourself", "Throwing your notes away"], "Talks, posters and slides help share ideas."]
      ]
    },
    {
      id: "g4", unit: "gu1", title: "How can we look after our oceans?", emoji: "🌊",
      mission: "Discover what harms oceans and plan actions to protect sea life.",
      cards: [
        ["🌊", "Amazing oceans", "Oceans cover most of the Earth. They are home to fish, turtles, dolphins, coral reefs and give us food and oxygen."],
        ["🥤", "Plastic problem", "Plastic bags, straws and bottles can end up in the sea. Turtles can mistake bags for jellyfish and get sick."],
        ["♻️", "Reduce, reuse, recycle", "Use reusable bottles and bags, say no to straws, and recycle properly (the blue bins in Singapore)."],
        ["🏖️", "Taking action", "Beach clean-ups at places like East Coast Park help remove rubbish before it reaches the sea."],
        ["🐠", "Coral reefs", "Singapore has coral reefs too, around the southern islands. Corals need clean, cool water to survive."]
      ],
      qs: [
        [1, "Plastic problem", "Why are plastic bags dangerous to sea turtles?", ["Turtles may eat them, thinking they are jellyfish", "Turtles use them as hats", "Plastic is food", "They aren't dangerous"], "Plastic can block a turtle's stomach."],
        [1, "Reduce, reuse, recycle", "Which is a way to REDUCE plastic?", ["Bring your own water bottle", "Buy more bottled water", "Use 10 straws", "Throw rubbish in drains"], "Reusable bottles mean fewer plastic bottles."],
        [2, "Taking action", "A beach clean-up helps because…", ["It removes rubbish before it gets into the sea", "It makes the sand hotter", "It feeds the fish rubbish", "It doesn't help"], "Less litter on beaches means less in the sea."],
        [2, "Coral reefs", "Corals need…", ["Clean water", "Plastic", "Oil", "Rubbish"], "Pollution and warm water harm coral."],
        [2, "Reduce, reuse, recycle", "In Singapore, recyclables go into the…", ["Blue recycling bin", "Drain", "Sea", "Flower pot"], "The blue bins collect paper, plastic, metal and glass."],
        [1, "Amazing oceans", "Rubbish dropped in a drain can end up in the sea.", true, "Drains and canals flow to rivers and the sea."],
        [3, "Evaluation", "Which action helps oceans MOST over a long time?", ["Using less single-use plastic every day", "One photo of the sea", "Buying a toy fish", "Talking about it once"], "Daily habits add up to a big difference."],
        [3, "Communication", "Best way to encourage your school to use less plastic?", ["Make posters with facts and a clear request", "Hide all the bottles", "Complain without reasons", "Do nothing"], "Clear facts and a request persuade people."],
        [2, "Amazing oceans", "Oceans give us…", ["Food, oxygen and homes for sea life", "Nothing useful", "Only salt", "Only waves"], "Ocean plants (plankton) make lots of our oxygen."],
        [2, "Collaboration", "Your group plans a clean-up. What should you do first?", ["Agree on a plan and share jobs", "Argue", "Each go somewhere alone", "Skip planning"], "Planning together makes action work."],
        [3, "Research skill", "You count rubbish on a beach: plastic 34, paper 9, glass 3, metal 5. What conclusion fits?", ["Plastic is the biggest problem on this beach", "Glass is the biggest problem", "The beach is clean", "Metal is most common"], "34 is far more than the others."]
      ]
    }
  ]
};
