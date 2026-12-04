module.exports = {
  book: "Cambridge Primary Science Learner's Book 3 (2nd edition)",
  units: [
    { id: "su1", num: 1, name: "Plants are living things", power: "Green Guardian", color: "#17955A", icon: "🌱" },
    { id: "su2", num: 2, name: "Mixing materials", power: "Potion Master", color: "#7E57C2", icon: "🧪" },
    { id: "su3", num: 3, name: "Light and shadows", power: "Shadow Shifter", color: "#F29D0A", icon: "🔦" },
    { id: "su4", num: 4, name: "Staying alive", power: "Life Defender", color: "#E23744", icon: "❤️" },
    { id: "su5", num: 5, name: "Forces and magnets", power: "Force Field", color: "#2F5BEA", icon: "🧲" },
    { id: "su6", num: 6, name: "The Earth and the Moon", power: "Space Ranger", color: "#1D2B64", icon: "🌙" }
  ],
  chapters: [
    {
      id: "s1", unit: "su1", title: "Alive or not alive?", emoji: "🔍",
      mission: "Find out how scientists decide if something is alive.",
      cards: [
        ["🧬", "Signs of life", "Living things move, breathe (respire), feel (are sensitive), grow, get rid of waste (excrete), reproduce and need nutrition. A trick to remember: MRS GREN."],
        ["🌳", "Plants are alive too", "Plants grow, make seeds, need water and air, and turn towards light. They move slowly, so we often forget they are alive!"],
        ["🪨", "Never alive", "A rock, a plastic toy or a metal spoon were never alive. They don't grow, feed or reproduce."],
        ["🪵", "Once alive", "A wooden table, a dry leaf and cotton were once alive. They came from living things but are not alive now."],
        ["🔥", "Tricky ones", "Fire grows and 'eats' fuel, and a car moves, but they do not reproduce or grow like living things. They are not alive."]
      ],
      qs: [
        [1, "Signs of life", "Which of these is a living thing?", ["A mango tree", "A rock", "A plastic chair", "A pencil"], "A mango tree grows, needs water and makes seeds, so it is alive."],
        [1, "Signs of life", "In MRS GREN, what does the 'R' for 'reproduce' mean?", ["Making new living things like yourself", "Running fast", "Resting at night", "Reading books"], "To reproduce means to make young ones: seeds, babies or eggs."],
        [1, "Once alive", "A wooden ruler was…", ["Once alive", "Never alive", "Alive now", "Made of rock"], "Wood comes from trees, so a wooden ruler was once alive."],
        [1, "Never alive", "Which of these was NEVER alive?", ["A glass marble", "A dry leaf", "A cotton shirt", "A feather"], "Glass is made from sand. The others came from plants or animals."],
        [2, "Plants are alive too", "How do we know a plant is sensitive?", ["Its leaves turn towards the light", "It makes a noise", "It walks to water", "It changes colour to blue"], "Plants sense light and grow towards it. That is being sensitive."],
        [2, "Tricky ones", "A car moves and uses fuel. Why is it NOT alive?", ["It cannot grow or reproduce", "It is too big", "It has wheels", "It is made in a factory in Singapore"], "Living things must do ALL the life processes. A car cannot grow or make baby cars."],
        [1, "Signs of life", "Plants and animals both need…", ["Water and nutrition", "Electricity", "Batteries", "Televisions"], "All living things need water and food (nutrition) to stay alive."],
        [2, "Signs of life", "Which life process is 'getting rid of waste'?", ["Excretion", "Growth", "Movement", "Sensitivity"], "Excretion means removing waste from the body."],
        [2, "Once alive", "Sort it: a leather shoe is…", ["Once alive", "Never alive", "Alive now", "A plant"], "Leather is made from animal skin, so it was once alive."],
        [1, "Plants are alive too", "Plants reproduce by making…", ["Seeds", "Batteries", "Bricks", "Stones"], "Many plants make flowers, then seeds that grow into new plants."],
        [3, "Tricky ones", "Fire grows and needs air. A scientist still says fire is not alive. What is the best reason?", ["Fire does not reproduce or have life processes of its own", "Fire is hot", "Fire is orange", "Fire is dangerous"], "Fire spreads, but it is not made of cells and does not feed, excrete or reproduce like living things."],
        [2, "Signs of life", "A seed in a packet is not growing. Is it alive?", ["Yes, it is alive but resting until it gets water and warmth", "No, it is a stone", "No, it was never alive", "Only on Sundays"], "Seeds are alive but dormant (resting). Give them water and warmth and they grow."],
        [1, "Never alive", "A metal spoon is a living thing.", false, "A spoon cannot grow, feed or reproduce. It was never alive."],
        [3, "Signs of life", "Put these in order of how a bean plant's life goes.", { order: ["Seed", "Seed sprouts (germinates)", "Young plant grows leaves", "Plant flowers", "New seeds form"] }, "Seed → germination → growth → flowers → new seeds. Then the cycle starts again."]
      ]
    },
    {
      id: "s2", unit: "su1", title: "Plant parts", emoji: "🌻",
      mission: "Meet the roots, stem, leaves and flowers, and the job each one does.",
      cards: [
        ["🌱", "Roots", "Roots hold the plant firmly in the soil and take in water and minerals."],
        ["🌿", "Stem", "The stem holds the plant up towards the light and carries water from the roots to the leaves, like a straw."],
        ["🍃", "Leaves", "Leaves use sunlight, air and water to make food for the plant."],
        ["🌸", "Flowers", "Flowers make seeds so new plants can grow. Bright colours and scent attract insects like bees."],
        ["🥕", "Parts we eat", "Carrot = root, celery = stem, spinach (bayam) = leaves, broccoli = flowers, peas = seeds."]
      ],
      qs: [
        [1, "Roots", "Which part of a plant takes in water from the soil?", ["Roots", "Leaves", "Flowers", "Fruits"], "Roots soak up water and minerals and hold the plant in place."],
        [1, "Stem", "What does the stem do?", ["Holds the plant up and carries water", "Makes seeds", "Makes food from sunlight", "Smells nice"], "The stem supports the plant and is a pathway for water."],
        [1, "Leaves", "Which part makes food for the plant?", ["Leaves", "Roots", "Stem", "Seeds"], "Leaves make food using sunlight, water and air."],
        [1, "Flowers", "What is the main job of a flower?", ["To make seeds", "To hold the plant up", "To take in water", "To store food in the soil"], "Flowers make seeds so new plants can grow."],
        [2, "Parts we eat", "When you eat a carrot, which plant part are you eating?", ["Root", "Stem", "Leaf", "Flower"], "A carrot is a big root that stores food."],
        [2, "Parts we eat", "Broccoli is a bunch of tiny…", ["Flowers", "Roots", "Seeds", "Stems only"], "Broccoli heads are clusters of flower buds."],
        [2, "Stem", "A white flower is put in coloured water. After a day its petals turn blue. What does this show?", ["The stem carries water up to the flower", "Flowers like blue", "Roots make colour", "The petals were painted"], "The coloured water travelled up the stem to the petals."],
        [2, "Flowers", "Why are many flowers brightly coloured?", ["To attract insects like bees", "To scare away the sun", "To keep warm", "To drink water"], "Insects visit bright flowers and help carry pollen so seeds can form."],
        [1, "Roots", "Roots also hold the plant firmly in the ground.", true, "Yes! Roots anchor the plant so wind and rain don't knock it over."],
        [3, "Leaves", "A plant's leaves are all removed. What will happen?", ["It cannot make food and will become weak", "It will grow faster", "It will make more flowers", "Nothing will change"], "Without leaves the plant cannot make its food, so it weakens."],
        [2, "Parts we eat", "Which of these do we eat as leaves?", ["Kangkong", "Potato", "Peanut", "Corn kernel"], "Kangkong is a leafy vegetable, popular in Singapore."],
        [3, "Plant parts", "Match the job: 'carries water like a drinking straw' is the…", ["Stem", "Flower", "Seed", "Petal"], "The stem has tiny tubes that carry water upwards."],
        [1, "Seeds", "A mango seed is found inside the…", ["Fruit", "Root", "Leaf", "Stem"], "Fruits grow from flowers and protect the seeds inside."]
      ]
    },
    {
      id: "s3", unit: "su1", title: "Plants and light", emoji: "☀️",
      mission: "Test what happens to plants with and without light.",
      cards: [
        ["☀️", "Plants need light", "Plants need light to make their food in their leaves. Without light they grow weak and pale."],
        ["🌗", "Growing towards light", "A plant on a windowsill bends towards the window. Plants grow towards light."],
        ["📦", "Plants in the dark", "A plant kept in a dark cupboard turns yellow and grows tall and thin, looking for light."],
        ["🧪", "A fair test", "To test light, change ONE thing (light or dark) and keep everything else the same: same plant, pot, soil and water."],
        ["📏", "Measuring", "Scientists measure plant height with a ruler in centimetres and record the results in a table."]
      ],
      qs: [
        [1, "Plants need light", "Why do plants need light?", ["To make their food", "To keep them cold", "To make them heavy", "To stop them growing"], "Leaves use light to make food for the plant."],
        [2, "Plants in the dark", "A bean plant is kept in a dark cupboard for two weeks. Its leaves will most likely be…", ["Yellow and pale", "Dark green and strong", "Red", "Blue"], "Without light the leaves can't stay green and healthy."],
        [2, "Growing towards light", "A plant on the windowsill bends towards the window because…", ["It grows towards the light", "The wind pushes it", "It wants to see outside", "The pot is crooked"], "Plants sense light and grow towards it."],
        [2, "A fair test", "In a fair test about light, what should be DIFFERENT between the two plants?", ["The amount of light", "The amount of water", "The type of plant", "The size of the pot"], "Change only one thing: the light. Keep everything else the same."],
        [3, "A fair test", "Ali gives his plant in the light more water than the plant in the dark. Why is this not a fair test?", ["He changed two things, so he can't tell which one made the difference", "Plants don't need water", "The plants are too small", "He should use more pots"], "Only one thing should change. Otherwise you don't know what caused the result."],
        [1, "Measuring", "Which tool measures how tall a plant has grown?", ["Ruler", "Thermometer", "Clock", "Weighing scale"], "A ruler measures length in centimetres."],
        [1, "Plants need light", "A plant can grow healthily forever in a totally dark room.", false, "Plants need light to make food. In the dark they become weak and die."],
        [2, "Plants in the dark", "A plant in the dark grows tall and thin. Why?", ["It is stretching to find light", "It has too much food", "It is very healthy", "The soil is magic"], "The plant uses its stored food to grow taller, looking for light."],
        [3, "Measuring", "A plant was 5 cm tall. After a week in the light it was 12 cm. How many cm did it grow?", "7", "12 − 5 = 7 cm."],
        [2, "Growing towards light", "Plants in a rainforest grow very tall because…", ["They compete to reach the sunlight", "They want to touch clouds", "Rain pushes them up", "They are scared of animals"], "Under the thick forest roof it is shady, so trees grow tall to reach light."],
        [3, "A fair test", "Put the steps of a plant investigation in order.", { order: ["Ask a question", "Plan a fair test", "Do the test and measure", "Record results in a table", "Make a conclusion"] }, "Question → plan → test → record → conclude. That's how scientists work."],
        [1, "Plants need light", "Which place is best for a potted plant in a flat?", ["Near a sunny window", "Inside a closed cupboard", "Under the bed", "Inside the fridge"], "A sunny window gives the plant the light it needs."]
      ]
    },
    {
      id: "s4", unit: "su1", title: "Plants need water and the right temperature", emoji: "💧",
      mission: "Discover how water and warmth help plants grow.",
      cards: [
        ["💧", "Water", "Plants need water to stay firm and to make food. Too little water and they wilt (droop). Too much and the roots can rot."],
        ["🌡️", "Temperature", "Most plants grow best when it is warm, not too hot and not freezing. Frost can kill many plants."],
        ["🥀", "Wilting", "A wilted plant droops because it has lost water. Watering it often makes it stand up again."],
        ["🌵", "Different needs", "A cactus needs very little water. A rice plant grows in wet, flooded fields. Plants are suited to where they live."],
        ["📊", "Healthy plants checklist", "Light + water + warmth + air + nutrients from soil = a healthy plant."]
      ],
      qs: [
        [1, "Water", "A plant has not been watered for a week. Its leaves droop. This is called…", ["Wilting", "Flowering", "Sprouting", "Shining"], "Wilting means drooping because the plant has lost water."],
        [1, "Water", "What do plants need to grow well?", ["Light, water, air and warmth", "Only darkness", "Only salt water", "Plastic and sand"], "Plants need light, water, air, warmth and nutrients from the soil."],
        [2, "Water", "Too much water can harm a plant because…", ["The roots can rot", "The leaves get too big", "The plant turns into a tree", "It makes the plant cold"], "Roots also need air. Soggy soil can rot them."],
        [2, "Temperature", "Two seed trays: one in a warm room, one in the freezer. Which seeds will sprout?", ["The ones in the warm room", "The ones in the freezer", "Both the same", "Neither ever"], "Seeds need warmth to germinate. Freezing stops them."],
        [2, "Different needs", "Which plant needs the LEAST water?", ["Cactus", "Rice", "Water lily", "Lotus"], "Cacti store water in their thick stems and live in dry deserts."],
        [1, "Temperature", "Frost can kill many plants.", true, "Freezing temperatures damage plant cells."],
        [3, "Wilting", "A wilted plant is watered. After an hour it stands up again. What does this tell us?", ["Water helps keep the plant firm", "The plant was asleep", "Water makes flowers grow instantly", "Plants dislike water"], "Water fills the plant's cells and makes it firm again."],
        [2, "Different needs", "Why can plants grow so well all year round in Singapore?", ["It is warm and rainy all year", "It snows a lot", "There is no sunlight", "It is very dry"], "Singapore's warm, wet climate is great for plant growth."],
        [3, "A fair test", "Mei wants to know if warmth affects how fast cress grows. What must she keep the SAME?", ["Water, light, soil and type of seed", "The temperature", "Nothing", "Only the colour of the pot"], "Only the temperature changes. Everything else must stay the same."],
        [2, "Water", "How does water get from the soil to the leaves?", ["In through the roots and up the stem", "Through the flowers", "Through the air only", "It falls on the leaves only"], "Roots take in water; the stem carries it to the leaves."],
        [3, "Temperature", "Cress grown at 5 °C grew 1 cm; at 20 °C it grew 6 cm. Which is the best conclusion?", ["Cress grows more when it is warmer (up to a point)", "Cress grows best in the cold", "Temperature makes no difference", "Cress needs no water"], "The warmer cress grew more, so warmth helps it grow."],
        [1, "Healthy plants checklist", "Soil gives plants…", ["Nutrients (minerals)", "Light", "Electricity", "Sugar cubes"], "Soil holds water and minerals the plant needs."]
      ]
    },
    {
      id: "s5", unit: "su2", title: "Solids, liquids and gases", emoji: "🧊",
      mission: "Sort materials into solids, liquids and gases.",
      cards: [
        ["🧊", "Solids", "Solids keep their own shape. You can hold them. Examples: ice, wood, a coin."],
        ["💧", "Liquids", "Liquids flow and take the shape of their container. They can be poured. Examples: water, milk, oil."],
        ["💨", "Gases", "Gases spread out to fill any space. Most are invisible. Examples: air, steam, the gas in a balloon."],
        ["🍚", "Tricky solids", "Sand, rice and sugar can be poured, but each tiny grain keeps its shape, so they are solids."],
        ["♨️", "Changing state", "Heating ice turns it into water (melting). Heating water turns it into steam. Cooling reverses it."]
      ],
      qs: [
        [1, "Solids", "Which of these is a solid?", ["A wooden block", "Orange juice", "Air", "Steam"], "A wooden block keeps its own shape, so it is solid."],
        [1, "Liquids", "Which of these is a liquid?", ["Milk", "Ice cube", "Pencil", "Air"], "Milk flows and takes the shape of its cup."],
        [1, "Gases", "The air inside a balloon is a…", ["Gas", "Solid", "Liquid", "Metal"], "Air is a gas. It spreads out to fill the balloon."],
        [2, "Liquids", "When you pour water from a tall glass into a bowl, its shape…", ["Changes to fit the bowl", "Stays tall", "Turns square", "Becomes solid"], "Liquids take the shape of whatever container they are in."],
        [2, "Tricky solids", "Sand can be poured. Why is it still a solid?", ["Each grain keeps its own shape", "It is wet", "It is brown", "It is heavy"], "Sand is lots of tiny solid grains, each with its own shape."],
        [2, "Changing state", "Ice turning into water is called…", ["Melting", "Freezing", "Boiling", "Mixing"], "Melting happens when a solid is heated and becomes a liquid."],
        [2, "Changing state", "Water turning into ice is called…", ["Freezing", "Melting", "Evaporating", "Dissolving"], "Cooling water below 0 °C freezes it into ice."],
        [1, "Gases", "Gases spread out to fill the space they are in.", true, "That's why you can smell perfume across a room."],
        [3, "Gases", "Steam from a kettle is water as a…", ["Gas", "Solid", "Metal", "Powder"], "When water boils, it becomes water vapour, a gas. (The white cloud you see is tiny droplets cooling down.)"],
        [3, "Sorting", "Which group lists ONE solid, ONE liquid and ONE gas?", ["Coin, honey, air", "Ice, rock, wood", "Juice, oil, milk", "Steam, air, oxygen"], "Coin is solid, honey is liquid (thick, but it flows), air is gas."],
        [2, "Liquids", "Honey flows slowly. It is a…", ["Liquid", "Solid", "Gas", "Rock"], "Honey is a thick (viscous) liquid. It still flows and takes the container's shape."],
        [1, "Solids", "Solids can be poured like water.", false, "Solids keep their shape. Only powders and grains can be poured, and each grain is still solid."],
        [3, "Changing state", "Put these in order as ice is heated.", { order: ["Solid ice", "Ice melts", "Liquid water", "Water boils", "Steam (gas)"] }, "Heating: solid → melting → liquid → boiling → gas."]
      ]
    },
    {
      id: "s6", unit: "su2", title: "Separating mixtures", emoji: "🥣",
      mission: "Learn to separate mixed-up materials like a scientist.",
      cards: [
        ["🥗", "What is a mixture?", "A mixture is two or more materials mixed together, like rice and beans, or sand and pebbles. They can usually be separated again."],
        ["✋", "Picking out", "Big pieces can be picked out by hand, like taking peanuts out of a bowl of raisins."],
        ["🕳️", "Sieving", "A sieve has holes. Small bits fall through, big bits stay on top. It separates solids of different sizes."],
        ["🧲", "Using a magnet", "A magnet can pull iron paper clips or iron filings out of a mixture with sand."],
        ["🔬", "Choose the best way", "Scientists choose the method that fits the materials: size → sieve, iron → magnet."]
      ],
      qs: [
        [1, "What is a mixture?", "Which of these is a mixture?", ["Rice mixed with dried beans", "A single coin", "Pure water", "One pebble"], "Rice and beans together are two materials mixed: a mixture."],
        [1, "Sieving", "Which tool separates small grains of sand from bigger pebbles?", ["A sieve", "A spoon", "A thermometer", "A torch"], "Sand falls through the holes; pebbles stay on top."],
        [2, "Using a magnet", "How can you separate iron paper clips from sand?", ["Use a magnet", "Add water", "Use a torch", "Shake it in a bag"], "The magnet attracts the iron clips but not the sand."],
        [2, "Sieving", "In a sieve, which part stays on top?", ["The bigger pieces", "The smaller pieces", "The water only", "Nothing"], "Only pieces smaller than the holes can fall through."],
        [2, "Choose the best way", "Best way to separate big marbles from flour?", ["Sieve", "Magnet", "Filter paper and water", "Melting"], "Flour falls through the sieve and marbles stay behind."],
        [1, "What is a mixture?", "Mixtures can often be separated again.", true, "The materials in a mixture are not joined, so we can separate them."],
        [3, "Using a magnet", "A mixture has sand, plastic beads and iron nails. Which TWO steps separate all three?", ["Magnet for nails, then sieve for beads and sand", "Only a magnet", "Only water", "Only shaking"], "The magnet removes iron nails; the sieve separates big beads from fine sand."],
        [2, "Picking out", "Which mixture is easiest to separate by hand?", ["Apples and oranges", "Salt and sugar", "Sand and flour", "Milk and water"], "Apples and oranges are big, so you can pick them out."],
        [3, "Choose the best way", "Why won't a magnet separate copper coins from sand?", ["Copper is not magnetic", "Copper is too heavy", "Sand is magnetic", "Coins are too small"], "Only some metals, like iron and steel, are attracted to magnets."],
        [2, "Sieving", "A cook uses a sieve to remove lumps from flour. The lumps are…", ["Too big to pass through the holes", "Magnetic", "Liquid", "Invisible"], "Fine flour passes through; lumps stay in the sieve."],
        [1, "Using a magnet", "A magnet attracts…", ["Iron filings", "Sand", "Plastic", "Wood"], "Iron is a magnetic material."],
        [3, "Choose the best way", "Put the steps in order to separate paper clips, rice and flour.", { order: ["Use a magnet to lift out the paper clips", "Pour the rest into a sieve", "Shake so the flour falls through", "Rice is left in the sieve"] }, "Magnet first for iron, then sieve to separate by size."]
      ]
    },
    {
      id: "s7", unit: "su2", title: "Dissolving materials", emoji: "🥤",
      mission: "Find out which materials vanish into water, and where they go.",
      cards: [
        ["🧂", "Dissolving", "When salt or sugar is stirred into water, it seems to disappear. It has dissolved: broken into tiny bits spread through the water."],
        ["👅", "Still there!", "Dissolved sugar is still there: the water tastes sweet. (Never taste things in science class unless a teacher says it's safe!)"],
        ["🚫", "Insoluble", "Sand, chalk and pepper do NOT dissolve. They are insoluble and you can still see them."],
        ["🔥", "Faster dissolving", "Sugar dissolves faster in hot water, when you stir, and when the grains are smaller."],
        ["🧴", "Solution", "Water with something dissolved in it is a solution. It is clear (see-through), though it may be coloured."]
      ],
      qs: [
        [1, "Dissolving", "When sugar disappears in water, we say it has…", ["Dissolved", "Melted", "Frozen", "Evaporated"], "Sugar breaks into tiny pieces that spread through the water."],
        [1, "Insoluble", "Which of these does NOT dissolve in water?", ["Sand", "Salt", "Sugar", "Instant coffee powder"], "Sand is insoluble: it sinks to the bottom."],
        [2, "Faster dissolving", "Which makes sugar dissolve faster?", ["Using hot water and stirring", "Using ice-cold water", "Not stirring", "Using bigger sugar lumps"], "Heat and stirring help the sugar break up and spread faster."],
        [2, "Still there!", "How do we know sugar is still in the water after it dissolves?", ["The water tastes sweet", "The water turns black", "The cup gets heavier... and smells", "We can see the grains"], "The sweetness proves the sugar is still there."],
        [1, "Dissolving", "Melting and dissolving are the same thing.", false, "Melting needs heat (ice → water). Dissolving is a solid spreading into a liquid."],
        [2, "Solution", "Salt water is an example of a…", ["Solution", "Gas", "Solid", "Magnet"], "Salt dissolved in water makes a solution."],
        [3, "Faster dissolving", "Which will dissolve fastest in warm water?", ["Fine sugar powder", "A large sugar cube", "A rock candy lump", "They all take the same time"], "Smaller pieces have more surface touching the water, so they dissolve faster."],
        [2, "Insoluble", "Chalk powder in water makes the water cloudy and settles at the bottom. Chalk is…", ["Insoluble", "Soluble", "A gas", "A liquid"], "Chalk does not dissolve, so it stays as tiny bits you can see."],
        [3, "Fair test", "Ravi tests if stirring speeds up dissolving. What should he keep the same?", ["Amount of water, temperature and amount of sugar", "Whether he stirs", "Nothing at all", "The time he waits only"], "Only stirring changes. Everything else stays the same."],
        [2, "Dissolving", "Making Milo with hot water dissolves the powder…", ["Faster than with cold water", "Slower than with cold water", "Not at all", "Only if you add ice"], "Hot water dissolves powders more quickly."],
        [1, "Solution", "A solution of sugar and water is…", ["Clear (see-through)", "Full of floating lumps", "Solid", "Magnetic"], "When something fully dissolves, the solution is see-through."],
        [3, "Dissolving", "100 g of water + 10 g of salt fully dissolved. What is the mass of the salt water?", "110", "Nothing disappears: 100 g + 10 g = 110 g."]
      ]
    },
    {
      id: "s8", unit: "su2", title: "Filtering", emoji: "☕",
      mission: "Use filters to clean muddy water and catch sand.",
      cards: [
        ["☕", "What is filtering?", "Filtering separates an insoluble solid from a liquid. The liquid passes through tiny holes in filter paper; the solid gets stuck."],
        ["🧻", "Filter paper", "Filter paper has holes too small to see. Sand and mud are caught, but water goes through."],
        ["🫖", "Everyday filters", "A tea strainer, a coffee filter and a water filter jug all use filtering."],
        ["⚠️", "Can't filter salt", "Salt dissolved in water passes straight through filter paper, because its bits are far too tiny."],
        ["☀️", "Evaporation", "To get the salt back, leave salty water in a warm place. The water evaporates and salt crystals are left."]
      ],
      qs: [
        [1, "What is filtering?", "Filtering is used to separate…", ["Sand from water", "Salt from water", "Sugar from water", "Two liquids"], "Sand is insoluble, so filter paper catches it."],
        [1, "Everyday filters", "Which is an everyday filter?", ["A tea strainer", "A spoon", "A ruler", "A magnet"], "A tea strainer catches tea leaves and lets the tea through."],
        [2, "Can't filter salt", "Why can't salt be separated from salty water by filtering?", ["Dissolved salt pieces are tiny and pass through the paper", "Salt is too heavy", "Salt is magnetic", "Filter paper melts"], "Dissolved salt passes straight through with the water."],
        [2, "Evaporation", "How can you get salt back from salt water?", ["Leave it to evaporate in a warm place", "Use a magnet", "Use a sieve", "Freeze it"], "The water evaporates into the air and salt crystals remain."],
        [2, "Filter paper", "After filtering muddy water, what is left on the filter paper?", ["Mud", "Clean water", "Salt", "Nothing"], "The solid mud is caught; cleaner water drips through."],
        [1, "What is filtering?", "Filtering can make muddy water look clearer.", true, "It removes bits of soil and sand."],
        [3, "Evaporation", "Put the steps in order to get clean salt from a mix of sand and salt.", { order: ["Add water and stir to dissolve the salt", "Filter to catch the sand", "Leave the salty water to evaporate", "Collect the salt crystals"] }, "Dissolve, filter, evaporate. A classic science method!"],
        [3, "Safety", "Filtered pond water looks clear. Is it safe to drink?", ["No, it may still have germs too small to see", "Yes, always", "Yes, if it is cold", "Only on hot days"], "Filtering removes bits you can see, not all germs. Drinking water must be treated."],
        [2, "Everyday filters", "Singapore cleans used water into NEWater using…", ["Very fine filters and treatment", "Magnets", "A kitchen sieve", "Sunlight only"], "NEWater uses advanced filters (membranes) and UV light to make water ultra-clean."],
        [2, "Choose the method", "Best way to separate rice grains from water after washing rice?", ["A sieve or colander", "Filter paper and evaporation", "A magnet", "Freezing"], "Rice grains are big, so a sieve or colander is enough."],
        [1, "Filter paper", "Filter paper has holes that are…", ["Very tiny", "As big as coins", "Square and huge", "Not there"], "The holes are too small for us to see."],
        [3, "Choose the method", "Chalk + water mixture: filter or evaporate to get the chalk back quickly?", ["Filter", "Evaporate only", "Use a magnet", "Sieve with big holes"], "Chalk is insoluble, so filtering catches it straight away."]
      ]
    },
    {
      id: "s9", unit: "su2", title: "Separating materials from rocks", emoji: "⛏️",
      mission: "See how useful materials like salt and metals are taken out of rocks.",
      cards: [
        ["🪨", "Rocks are mixtures", "Many rocks are mixtures of different materials. Rock salt is salt mixed with sand and bits of rock."],
        ["🧂", "Getting salt from rock salt", "Crush the rock salt, add water to dissolve the salt, filter out the sand, then evaporate the water."],
        ["⛏️", "Metals from rocks", "Iron, copper and gold come from rocks called ores. People separate the metal from the rest of the rock."],
        ["🌊", "Salt from the sea", "In hot countries, sea water is left in shallow pans. The sun evaporates the water, leaving sea salt."],
        ["🥇", "Panning for gold", "Gold is heavy. Miners swirl gravel and water in a pan so light bits wash away and gold stays at the bottom."]
      ],
      qs: [
        [1, "Rocks are mixtures", "Rock salt is a mixture of…", ["Salt, sand and bits of rock", "Sugar and water", "Gold and silver", "Iron and air"], "Rock salt is dug from the ground and is mixed with other material."],
        [2, "Getting salt from rock salt", "First step to get pure salt from rock salt?", ["Crush it and dissolve it in water", "Freeze it", "Use a magnet", "Burn it"], "Dissolving the salt lets you separate it from the insoluble sand."],
        [2, "Salt from the sea", "How do people get salt from sea water in salt pans?", ["The sun evaporates the water", "They use magnets", "They sieve the sea", "They freeze the sea"], "The water evaporates and salt is left."],
        [2, "Metals from rocks", "A rock that metal is taken out of is called an…", ["Ore", "Egg", "Island", "Orbit"], "Ores are rocks containing useful metals."],
        [3, "Panning for gold", "Why does gold stay in the pan while sand washes away?", ["Gold is much heavier", "Gold is magnetic", "Gold floats", "Gold dissolves"], "Heavy gold sinks; lighter sand is washed out by the water."],
        [3, "Getting salt from rock salt", "Put the steps in order to get clean salt from rock salt.", { order: ["Crush the rock salt", "Stir it in warm water", "Filter out sand and grit", "Evaporate the water", "Collect salt crystals"] }, "Crush → dissolve → filter → evaporate → collect."],
        [1, "Rocks are mixtures", "Some rocks contain metals like iron and copper.", true, "These rocks are called ores."],
        [2, "Choose the method", "Iron ore crushed into powder could have the iron bits pulled out using…", ["A magnet", "A tea strainer", "Filter paper", "A thermometer"], "Iron is magnetic, so magnets help separate it."],
        [2, "Salt from the sea", "Salt pans work best in places that are…", ["Hot and sunny", "Snowy", "Always dark", "Underwater"], "Heat speeds up evaporation."],
        [3, "Scientists", "Which job uses science to find useful materials in rocks?", ["Geologist", "Baker", "Pilot", "Florist"], "Geologists study rocks and find where useful materials are."],
        [1, "Evaporation", "When water evaporates, it turns into…", ["Water vapour (a gas)", "Ice", "Sand", "Salt"], "Evaporation changes liquid water into a gas."]
      ]
    },
    {
      id: "s10", unit: "su3", title: "Shadows", emoji: "👤",
      mission: "Find out how shadows are made.",
      cards: [
        ["🔦", "Light travels straight", "Light comes from a light source, like the Sun or a torch, and travels in straight lines."],
        ["👤", "Making a shadow", "When an object blocks light, a dark area forms behind it. That dark area is a shadow."],
        ["🧱", "Opaque objects", "Objects that light cannot pass through are opaque, like wood, metal and your body. They make dark shadows."],
        ["🌞", "Light sources", "Light sources make their own light: the Sun, a lamp, a candle. The Moon is NOT a light source: it reflects sunlight."],
        ["🖐️", "Shadow shapes", "A shadow has the outline shape of the object, but no colours or details."]
      ],
      qs: [
        [1, "Making a shadow", "A shadow forms when…", ["An object blocks light", "Light passes through glass", "It is completely dark", "We close our eyes"], "Blocked light leaves a dark shape behind the object."],
        [1, "Light sources", "Which of these is a light source?", ["The Sun", "The Moon", "A mirror", "A book"], "The Sun makes its own light. The Moon only reflects sunlight."],
        [2, "Light travels straight", "Light travels in…", ["Straight lines", "Circles", "Zig-zags", "Spirals"], "Because light goes straight, it can't bend around objects, which is why shadows form."],
        [2, "Opaque objects", "A wooden door is opaque. This means…", ["Light cannot pass through it", "It lets all light through", "It glows", "It is see-through"], "Opaque materials block light completely."],
        [2, "Shadow shapes", "Your shadow shows…", ["Your outline shape only", "The colour of your clothes", "Your face details", "What you are thinking"], "A shadow is just a dark outline."],
        [1, "Light sources", "The Moon makes its own light.", false, "The Moon reflects light from the Sun."],
        [3, "Making a shadow", "To make a shadow you need…", ["A light source, an opaque object and a surface", "Only a wall", "Only darkness", "Water and a mirror"], "Light shines, the object blocks it, and the shadow falls on a surface."],
        [2, "Light sources", "Which is NOT a light source?", ["A shiny spoon", "A candle flame", "A torch", "A lamp"], "A spoon only reflects light; it doesn't make light."],
        [3, "Light travels straight", "Why can't you see around a corner?", ["Light travels in straight lines", "Corners are dark", "Walls are transparent", "Eyes are round"], "Light from behind the corner can't bend to reach your eyes."],
        [2, "Shadow puppets", "In a shadow-puppet show, the puppets are placed…", ["Between the light and the screen", "Behind the screen, away from light", "Inside the lamp", "Far from the light and screen"], "The puppet must block the light for its shadow to fall on the screen."],
        [1, "Safety", "You should never look straight at the Sun.", true, "The Sun's light is so strong it can damage your eyes."],
        [3, "Opaque objects", "Which would make the darkest shadow?", ["A metal tray", "A clear plastic bottle", "A glass of water", "A thin tissue"], "Metal is opaque and blocks all the light."]
      ]
    },
    {
      id: "s11", unit: "su3", title: "Changing shadows", emoji: "🌅",
      mission: "Make shadows grow, shrink and move around the clock.",
      cards: [
        ["🔦", "Closer = bigger", "Move an object closer to the torch and its shadow gets bigger. Move it away from the torch and the shadow gets smaller."],
        ["🌅", "Sun shadows change", "In the morning and evening the Sun is low, so shadows are long. At midday the Sun is high, so shadows are short."],
        ["🧭", "Shadows move", "As the Sun seems to move across the sky from east to west, shadows move too, pointing the opposite way from the Sun."],
        ["⏰", "Sundials", "Long ago people used sundials: the shadow of a stick shows the time of day."],
        ["📏", "Measuring shadows", "Measure a shadow at different times and record it in a table to find a pattern."]
      ],
      qs: [
        [1, "Closer = bigger", "You move your hand closer to a torch. The shadow becomes…", ["Bigger", "Smaller", "Coloured", "It disappears"], "Closer to the light blocks more light, so the shadow is bigger."],
        [2, "Sun shadows change", "When is your shadow the shortest?", ["Around midday", "Early morning", "Evening", "At sunset"], "At midday the Sun is high in the sky, so shadows are short."],
        [2, "Sun shadows change", "Why are shadows long in the evening?", ["The Sun is low in the sky", "The Sun is very hot", "There are more clouds", "The ground is wet"], "Low Sun means light hits objects at a slant, making long shadows."],
        [2, "Shadows move", "The Sun is in the east in the morning. Your shadow points to the…", ["West", "East", "Sky", "Ground under you only"], "Shadows point away from the light source."],
        [1, "Sundials", "A sundial uses a shadow to tell the…", ["Time", "Temperature", "Weather", "Date of birth"], "The shadow moves around the dial as the day goes on."],
        [3, "Closer = bigger", "A puppet is 10 cm from the torch, then moved to 40 cm from the torch. The shadow…", ["Gets smaller", "Gets bigger", "Stays the same", "Turns upside down"], "Further from the light, the shadow shrinks."],
        [1, "Shadows move", "Shadows stay in exactly the same place all day.", false, "They move and change length as the Sun seems to move across the sky."],
        [3, "Measuring shadows", "Shadow of a pole: 9am = 150 cm, 12pm = 20 cm, 3pm = 140 cm. What's the pattern?", ["Long, then short at midday, then long again", "It keeps getting longer", "It keeps getting shorter", "No pattern"], "Shadows shrink towards midday and grow again in the afternoon."],
        [2, "Sun shadows change", "Does the Sun really move across the sky?", ["No, the Earth spins, so the Sun only seems to move", "Yes, it walks", "Yes, the wind blows it", "Only on Mondays"], "The Earth turns, making the Sun appear to rise and set."],
        [2, "Measuring shadows", "Which tool would you use to measure a shadow on the playground?", ["Measuring tape", "Thermometer", "Stopwatch only", "Balance"], "A tape measure measures length."],
        [3, "Shadows move", "Put these shadow lengths in order through a sunny day.", { order: ["Long shadow in the morning", "Shorter shadow mid-morning", "Shortest shadow at midday", "Longer shadow in the afternoon", "Long shadow in the evening"] }, "Long → short → shortest → longer → long."],
        [1, "Closer = bigger", "Moving a toy away from the torch makes its shadow…", ["Smaller", "Bigger", "Brighter", "Rainbow-coloured"], "Less light is blocked, so the shadow is smaller."]
      ]
    },
    {
      id: "s12", unit: "su3", title: "Transparent materials", emoji: "🪟",
      mission: "Test which materials let light shine through.",
      cards: [
        ["🪟", "Transparent", "Transparent materials let almost all light through, so you can see clearly through them, like clear glass and clean water."],
        ["🧱", "Opaque", "Opaque materials let no light through, like wood, card and metal."],
        ["🌫️", "Translucent (sneak peek)", "Some materials let a little light through but you can't see clearly: they are translucent, like frosted glass."],
        ["🥽", "Choosing materials", "We use transparent materials where we need to see through: windows, spectacles, aquarium tanks, car windscreens."],
        ["🔦", "Testing with a torch", "Shine a torch through each material onto a screen. Bright spot = transparent; no light = opaque."]
      ],
      qs: [
        [1, "Transparent", "Which material is transparent?", ["Clear glass", "Wood", "Cardboard", "Brick"], "You can see clearly through clear glass."],
        [1, "Opaque", "A material that lets NO light through is…", ["Opaque", "Transparent", "Shiny", "Wet"], "Opaque materials block all light."],
        [2, "Choosing materials", "Why are windows made of transparent glass?", ["So light comes in and we can see out", "So the room is dark", "Because glass is cheap", "To keep out sound only"], "Transparent glass lets in daylight and lets us see outside."],
        [2, "Testing with a torch", "A torch is shone through a material and no light reaches the screen. The material is…", ["Opaque", "Transparent", "Translucent", "Liquid"], "No light got through, so it is opaque."],
        [2, "Transparent", "A transparent object makes…", ["Only a very faint shadow, or none", "A very dark shadow", "A coloured light source", "Loud sound"], "Most light passes through, so the shadow is very faint."],
        [1, "Choosing materials", "An aquarium needs to be transparent.", true, "So we can see the fish inside."],
        [3, "Choosing materials", "Which object would be USELESS if it were opaque?", ["Spectacles (glasses)", "A curtain for sleeping", "A lunchbox", "A door"], "Glasses must be transparent so we can see through them."],
        [2, "Sorting", "Which list is all transparent?", ["Clear glass, clean water, cling film", "Foil, wood, paper", "Steel, stone, rubber", "Card, cloth, clay"], "All three let light pass straight through."],
        [3, "Choosing materials", "Bedroom curtains for a good night's sleep should be…", ["Opaque", "Transparent", "Mirrors", "Made of glass"], "Opaque curtains block streetlight and early sunlight."],
        [2, "Testing with a torch", "In a fair test of materials with a torch, what must stay the same?", ["The torch and its distance from the material", "The material", "Nothing", "The colour of the screen changes each time"], "Only the material should change."],
        [1, "Opaque", "Which of these is opaque?", ["Aluminium foil", "Clear plastic bottle", "Glass", "Clean water"], "Foil blocks light completely."],
        [3, "Transparent", "Why do car windscreens have to be transparent but car doors don't?", ["The driver must see the road ahead", "Doors are too heavy for glass", "Windscreens keep the engine cool", "Doors face the sky"], "Safety: the driver needs a clear view."]
      ]
    },
    {
      id: "s13", unit: "su3", title: "Translucent materials", emoji: "🌫️",
      mission: "Discover the materials in between see-through and blocking.",
      cards: [
        ["🌫️", "Translucent", "Translucent materials let SOME light through, but things look blurry. Examples: tissue paper, frosted glass, greaseproof paper."],
        ["🚿", "Why use them?", "Bathroom windows use frosted glass: light comes in, but people can't see in clearly. That gives privacy."],
        ["🏮", "Lanterns", "Paper lanterns at Mid-Autumn Festival glow because the paper is translucent."],
        ["👤", "Shadows compared", "Opaque = dark shadow. Translucent = pale, fuzzy shadow. Transparent = very faint or no shadow."],
        ["🧪", "Light meter", "A light meter (or a phone app) measures how much light gets through a material. Higher number = more light."]
      ],
      qs: [
        [1, "Translucent", "Which material is translucent?", ["Tissue paper", "Clear glass", "Wood", "Steel"], "Tissue paper lets some light through but you can't see clearly through it."],
        [2, "Why use them?", "Why do bathrooms often have frosted glass?", ["To let light in but keep privacy", "To keep the room dark", "Because it's magnetic", "To make sound louder"], "Light comes in, but nobody can see clearly inside."],
        [2, "Shadows compared", "A translucent object makes a shadow that is…", ["Pale and fuzzy", "Very dark", "Bright and coloured", "Bigger than the object"], "Some light gets through, so the shadow is lighter."],
        [2, "Lanterns", "A Mid-Autumn paper lantern glows because its paper is…", ["Translucent", "Opaque", "Magnetic", "A light source"], "Light from inside shines through the thin paper."],
        [3, "Shadows compared", "Order these from DARKEST shadow to faintest.", { order: ["Cardboard (opaque)", "Greaseproof paper (translucent)", "Clear plastic (transparent)"] }, "Opaque blocks all, translucent blocks some, transparent blocks almost none."],
        [1, "Translucent", "You can see clearly through a translucent material.", false, "Only some light gets through, so what you see is blurry."],
        [3, "Light meter", "A light meter reads: card 0, tissue 40, clear plastic 95. Which is translucent?", ["Tissue", "Card", "Clear plastic", "None"], "Some, but not all, light passed through tissue."],
        [2, "Choosing materials", "Best material for a lampshade that gives soft light?", ["Translucent fabric", "Metal sheet", "Clear glass", "Thick wood"], "Translucent materials spread light softly."],
        [2, "Sorting", "Frosted glass is…", ["Translucent", "Opaque", "Transparent", "A liquid"], "It is glass with a rough surface that scatters light."],
        [1, "Translucent", "Which lets SOME light through?", ["Greaseproof paper", "Wooden block", "Book", "Brick"], "Greaseproof paper is translucent."],
        [3, "Scientists", "Why do scientists repeat a light test three times?", ["To check their results are reliable", "Because they forgot", "To use more batteries", "To make it longer"], "Repeating tests checks the results are similar each time."]
      ]
    },
    {
      id: "s14", unit: "su4", title: "Human organs", emoji: "🫀",
      mission: "Explore the organs inside your body and what they do.",
      cards: [
        ["🧠", "Brain", "Your brain controls your body. It helps you think, remember, feel and move. It's protected by your skull."],
        ["🫀", "Heart", "Your heart is a muscle that pumps blood all around your body, day and night."],
        ["🫁", "Lungs", "Your two lungs take in air when you breathe. Oxygen from the air goes into your blood."],
        ["🍽️", "Stomach and intestines", "Your stomach mashes food with juices. Your intestines take the goodness (nutrients) into your body."],
        ["🦴", "Skeleton and skin", "Bones support and protect your organs: the ribs protect the heart and lungs. Skin is your biggest organ and protects you from germs."]
      ],
      qs: [
        [1, "Heart", "Which organ pumps blood around the body?", ["Heart", "Brain", "Lungs", "Stomach"], "The heart is a strong muscle that pumps blood."],
        [1, "Lungs", "Which organs do we use to breathe?", ["Lungs", "Kidneys", "Stomach", "Heart"], "Lungs take in air with oxygen."],
        [1, "Brain", "Which organ controls the whole body?", ["Brain", "Stomach", "Skin", "Lungs"], "The brain sends messages through nerves to control the body."],
        [2, "Skeleton and skin", "What protects your heart and lungs?", ["The rib cage", "The skull", "The kneecap", "The stomach"], "Your ribs form a cage around the heart and lungs."],
        [2, "Brain", "What protects the brain?", ["The skull", "The ribs", "The spine only", "Hair"], "The hard skull is like a helmet for your brain."],
        [2, "Stomach and intestines", "Where does food go right after you swallow it?", ["Down the food pipe to the stomach", "Into the lungs", "Into the heart", "Into the brain"], "Food travels down the oesophagus (food pipe) into the stomach."],
        [1, "Skeleton and skin", "Skin is an organ.", true, "Skin is the body's largest organ. It protects us and helps keep our temperature right."],
        [3, "Heart", "After running, your heart beats faster because…", ["Your muscles need more oxygen from the blood", "Your heart is scared", "You ate too much", "Your bones are growing"], "Working muscles need more oxygen, so the heart pumps faster."],
        [2, "Lungs", "Breathing in gives your blood…", ["Oxygen", "Sugar", "Salt", "Water only"], "Oxygen passes from the lungs into the blood."],
        [3, "Stomach and intestines", "Put food's journey in order.", { order: ["Mouth", "Food pipe", "Stomach", "Small intestine", "Large intestine"] }, "Mouth → oesophagus → stomach → small intestine → large intestine."],
        [2, "Heart", "Where can you feel your pulse?", ["On your wrist", "On your hair", "On your fingernail", "On your elbow bone"], "The pulse is your heart's beat felt in a blood vessel."],
        [3, "Staying healthy", "Which helps keep your heart and lungs healthy?", ["Regular exercise", "Smoking", "Sitting all day", "Eating only sweets"], "Exercise makes the heart and lungs stronger."],
        [1, "Organs", "Organs are found…", ["Inside the body, each doing a special job", "Only in plants", "Only in the arms", "Outside the body"], "Organs are body parts with special jobs."]
      ]
    },
    {
      id: "s15", unit: "su4", title: "Animal groups and life cycles", emoji: "🦋",
      mission: "Sort animals into groups and follow their life cycles.",
      cards: [
        ["🐘", "Mammals", "Mammals have hair or fur and feed their babies milk. Most give birth to live young. Humans, cats and whales are mammals."],
        ["🐦", "Birds", "Birds have feathers, wings and beaks, and lay eggs with hard shells."],
        ["🐟", "Fish, reptiles, amphibians", "Fish have scales and gills and live in water. Reptiles have dry scaly skin (lizards, snakes). Amphibians like frogs live in water and on land."],
        ["🦋", "Insects", "Insects have 6 legs and 3 body parts. Many change shape as they grow: egg → caterpillar → pupa → butterfly."],
        ["🐸", "Life cycles", "Frog: egg (frogspawn) → tadpole → froglet → frog. Every life cycle goes round and round."]
      ],
      qs: [
        [1, "Mammals", "Which animal is a mammal?", ["Dog", "Snake", "Eagle", "Goldfish"], "Dogs have fur and feed their puppies milk."],
        [1, "Insects", "How many legs does an insect have?", ["6", "8", "4", "10"], "All insects have 6 legs. Spiders have 8, so they are not insects!"],
        [2, "Birds", "What do ALL birds have?", ["Feathers", "Fur", "Gills", "Six legs"], "Feathers are special to birds."],
        [2, "Fish, reptiles, amphibians", "A frog is an…", ["Amphibian", "Insect", "Mammal", "Bird"], "Amphibians live part of their life in water and part on land."],
        [2, "Mammals", "A whale lives in the sea. It is a…", ["Mammal", "Fish", "Reptile", "Amphibian"], "Whales breathe air and feed their babies milk, so they are mammals."],
        [3, "Life cycles", "Put the butterfly life cycle in order.", { order: ["Egg", "Caterpillar (larva)", "Pupa (chrysalis)", "Adult butterfly"] }, "Egg → caterpillar → pupa → butterfly."],
        [3, "Life cycles", "Put the frog life cycle in order.", { order: ["Frogspawn (eggs)", "Tadpole", "Froglet", "Adult frog"] }, "Eggs → tadpole → froglet → frog."],
        [1, "Fish, reptiles, amphibians", "Fish breathe using gills.", true, "Gills take oxygen from the water."],
        [2, "Fish, reptiles, amphibians", "A monitor lizard (often seen in Singapore parks) has dry, scaly skin. It is a…", ["Reptile", "Mammal", "Bird", "Amphibian"], "Reptiles have dry scaly skin and most lay eggs."],
        [2, "Insects", "A spider is NOT an insect because it has…", ["8 legs", "6 legs", "Feathers", "Fur"], "Spiders have 8 legs and 2 body parts. They are arachnids."],
        [3, "Mammals", "Which is TRUE of almost all mammals?", ["They give birth to live young and feed them milk", "They all lay eggs", "They all can fly", "They all live in water"], "Mammal mothers feed their young milk."],
        [2, "Life cycles", "A tadpole breathes with gills. An adult frog breathes with…", ["Lungs (and skin)", "Gills only", "Feathers", "Leaves"], "Frogs change a lot: they grow legs and lungs."],
        [1, "Birds", "A penguin cannot fly. Is it a bird?", ["Yes, it has feathers and lays eggs", "No, it is a fish", "No, it is a mammal", "No, it is an insect"], "Penguins are birds that swim instead of flying."]
      ]
    },
    {
      id: "s16", unit: "su4", title: "Food chains", emoji: "🔗",
      mission: "Follow the energy from the Sun through plants and animals.",
      cards: [
        ["☀️", "It starts with the Sun", "Plants use sunlight to make food. They are called producers."],
        ["🐛", "Consumers", "Animals cannot make their own food. They eat plants or other animals. They are consumers."],
        ["🔗", "Food chains", "A food chain shows what eats what. Arrows point from the food to the eater: grass → grasshopper → frog → snake."],
        ["🦁", "Herbivores, carnivores, omnivores", "Herbivores eat plants (cow). Carnivores eat animals (tiger). Omnivores eat both (human, bear)."],
        ["🦅", "Predator and prey", "A predator hunts other animals. The animal it hunts is its prey. An eagle is a predator; the mouse is its prey."]
      ],
      qs: [
        [1, "It starts with the Sun", "Every food chain starts with a…", ["Plant (producer)", "Lion", "Human", "Snake"], "Plants make food using sunlight, so they come first."],
        [2, "Food chains", "In a food chain, the arrow means…", ["'is eaten by'", "'is bigger than'", "'lives with'", "'is the mother of'"], "Grass → rabbit means the grass is eaten by the rabbit."],
        [1, "Herbivores, carnivores, omnivores", "An animal that eats only plants is a…", ["Herbivore", "Carnivore", "Predator", "Producer"], "Herb = plant. Herbivores like cows eat plants."],
        [2, "Herbivores, carnivores, omnivores", "Humans eat plants and animals. We are…", ["Omnivores", "Herbivores", "Carnivores", "Producers"], "Omnivores eat both."],
        [2, "Predator and prey", "In 'leaf → caterpillar → bird', which is the predator of the caterpillar?", ["Bird", "Leaf", "Sun", "Caterpillar"], "The bird hunts and eats the caterpillar."],
        [3, "Food chains", "Put this food chain in order.", { order: ["Grass", "Grasshopper", "Frog", "Snake"] }, "Grass is eaten by the grasshopper, then the frog, then the snake."],
        [1, "Consumers", "Animals can make their own food from sunlight.", false, "Only plants can. Animals must eat (consume) food."],
        [3, "Food chains", "In 'algae → small fish → kingfisher', what happens if all the small fish disappear?", ["The kingfishers have less food", "The algae disappear", "Nothing changes", "The Sun stops"], "Everything in a chain depends on the link before it."],
        [2, "Predator and prey", "A mouse is hunted by an owl. The mouse is the…", ["Prey", "Predator", "Producer", "Plant"], "Prey are animals hunted for food."],
        [2, "Herbivores, carnivores, omnivores", "A tiger is a…", ["Carnivore", "Herbivore", "Producer", "Omnivore that eats grass mainly"], "Tigers eat meat."],
        [3, "Consumers", "Where does a lion's energy first come from?", ["The Sun", "The lion's teeth", "Water", "The moon"], "Sun → grass → zebra → lion. All energy starts with the Sun."],
        [1, "It starts with the Sun", "Plants are called producers because they…", ["Produce (make) their own food", "Produce noise", "Make animals", "Make rain"], "They make food from sunlight, air and water."]
      ]
    },
    {
      id: "s17", unit: "su4", title: "Fossils", emoji: "🦖",
      mission: "Dig into fossils and what they tell us about the past.",
      cards: [
        ["🦴", "What is a fossil?", "A fossil is the remains or trace of a plant or animal that lived a very long time ago, preserved in rock."],
        ["⏳", "How fossils form", "An animal dies and is buried by mud or sand. Over millions of years the mud becomes rock and the hard parts turn to stone."],
        ["👣", "Trace fossils", "Footprints, burrows and nests can also become fossils. They show how animals moved and lived."],
        ["🦕", "Extinct animals", "Dinosaurs are extinct: there are none alive now. We know about them only from fossils."],
        ["👩‍🔬", "Mary Anning", "Mary Anning (1799–1847) found amazing sea-reptile fossils in England and helped scientists learn about ancient life."]
      ],
      qs: [
        [1, "What is a fossil?", "A fossil is…", ["The remains of a living thing from long ago, preserved in rock", "A new type of plant", "A shiny stone from the shop", "A kind of insect"], "Fossils are clues from the distant past."],
        [2, "How fossils form", "Which parts of an animal usually become fossils?", ["Hard parts like bones, teeth and shells", "Soft parts like eyes", "Fur and feathers always", "Its colour"], "Soft parts rot away; hard parts last longer."],
        [3, "How fossils form", "Put the steps of fossil formation in order.", { order: ["An animal dies", "It is buried by mud or sand", "Soft parts rot away", "Over millions of years mud becomes rock", "The fossil is found"] }, "Die → buried → soft parts rot → rock forms → discovered."],
        [2, "Extinct animals", "'Extinct' means…", ["There are none of that animal alive anymore", "Very big", "Very fast", "Lives underwater"], "Dinosaurs are extinct."],
        [2, "Trace fossils", "A dinosaur footprint in rock is a…", ["Trace fossil", "Living thing", "Magnet", "Crystal"], "Trace fossils show activity, like walking."],
        [1, "How fossils form", "Fossils form in just a few days.", false, "Fossils take thousands to millions of years to form."],
        [2, "Mary Anning", "Mary Anning was famous for…", ["Finding fossils", "Flying planes", "Inventing the phone", "Writing songs"], "She found fossils of ancient sea reptiles."],
        [3, "Scientists", "What can fossils tell scientists?", ["What living things were like long ago and how life has changed", "Tomorrow's weather", "How to make plastic", "The time of day"], "Fossils show how plants and animals have changed over time."],
        [2, "Scientists", "A scientist who studies fossils is a…", ["Palaeontologist", "Dentist", "Astronaut", "Chef"], "Palaeontologists dig up and study fossils."],
        [1, "Extinct animals", "We know about dinosaurs mostly from…", ["Fossils", "Videos", "Living dinosaurs", "Zoos"], "No one has seen a living dinosaur; we use fossils."],
        [3, "How fossils form", "Why are fossils usually found in rocks made from layers of mud and sand?", ["Mud and sand bury and protect the remains", "Those rocks are magnetic", "Fossils float to the top", "They are hot"], "Quick burial protects remains so they can slowly become fossils."]
      ]
    },
    {
      id: "s18", unit: "su5", title: "Forces and forcemeters", emoji: "💪",
      mission: "Push, pull and measure forces in newtons.",
      cards: [
        ["👐", "Pushes and pulls", "A force is a push or a pull. Forces can make things start moving, stop, speed up, slow down or change direction."],
        ["🔄", "Changing shape", "Forces can change an object's shape: squeezing dough, stretching a rubber band, squashing a can."],
        ["⚖️", "Measuring forces", "Forces are measured in newtons (N), named after the scientist Isaac Newton."],
        ["📏", "Forcemeters", "A forcemeter has a spring and a scale. Pull the hook and read where the pointer stops."],
        ["➡️", "Arrows", "Scientists draw forces as arrows. The arrow shows the direction; a longer arrow means a bigger force."]
      ],
      qs: [
        [1, "Pushes and pulls", "A force is a…", ["Push or a pull", "Kind of food", "Colour", "Sound only"], "Every force is a push or a pull."],
        [1, "Pushes and pulls", "Opening a drawer is a…", ["Pull", "Push", "Twist only", "Neither"], "You pull a drawer towards you."],
        [2, "Measuring forces", "Forces are measured in…", ["Newtons (N)", "Metres", "Litres", "Grams"], "The unit of force is the newton, N."],
        [2, "Forcemeters", "Which tool measures force?", ["Forcemeter", "Ruler", "Thermometer", "Measuring jug"], "A forcemeter uses a spring to measure pulls."],
        [2, "Changing shape", "Squeezing play dough shows that forces can…", ["Change an object's shape", "Make light", "Make it magnetic", "Make it colder"], "The squeeze (push) changes the shape."],
        [1, "Pushes and pulls", "Kicking a football is a push.", true, "Your foot pushes the ball away."],
        [3, "Forcemeters", "A bag reads 12 N on a forcemeter. A heavier bag would read…", ["More than 12 N", "Less than 12 N", "Exactly 12 N", "0 N"], "Heavier objects pull down more, so the reading is bigger."],
        [2, "Arrows", "A longer force arrow means…", ["A bigger force", "A smaller force", "No force", "A faster clock"], "Arrow length shows how big the force is."],
        [3, "Pushes and pulls", "Which force makes a moving bicycle slow down when you brake?", ["Friction from the brakes", "Magnetism", "Light", "Sound"], "Brakes rub on the wheels, creating friction that slows you."],
        [2, "Pushes and pulls", "Forces can make a ball change direction, like when you…", ["Hit it with a bat", "Look at it", "Paint it", "Count it"], "The bat's push changes the ball's direction."],
        [3, "Forcemeters", "Shoe A needs 4 N to drag, shoe B needs 9 N. How much more force does B need?", "5", "9 − 4 = 5 N."],
        [1, "Measuring forces", "The newton is named after…", ["Isaac Newton", "A fruit", "A city", "A planet"], "Isaac Newton was a famous scientist who studied forces."]
      ]
    },
    {
      id: "s19", unit: "su5", title: "Gravity", emoji: "🍎",
      mission: "Discover the invisible force that pulls everything down.",
      cards: [
        ["🍎", "What is gravity?", "Gravity is a pulling force. The Earth's gravity pulls everything towards the centre of the Earth, so things fall down."],
        ["⚖️", "Weight", "Weight is the force of gravity on an object. It is measured in newtons. Heavier objects have a bigger weight."],
        ["🌍", "Everywhere on Earth", "People everywhere on Earth are pulled towards its centre, so nobody falls off, even on the other side!"],
        ["🌙", "Gravity on the Moon", "The Moon's gravity is weaker (about one-sixth). Astronauts there can jump much higher."],
        ["🍏", "Newton's apple", "The story says Isaac Newton wondered about gravity after seeing an apple fall from a tree."]
      ],
      qs: [
        [1, "What is gravity?", "Gravity pulls things…", ["Towards the centre of the Earth", "Up into the sky", "Sideways", "Nowhere"], "That's why a dropped ball falls to the ground."],
        [1, "What is gravity?", "When you drop a pencil, it falls because of…", ["Gravity", "Friction", "Magnetism", "Light"], "Gravity pulls it down."],
        [2, "Weight", "Weight is measured in…", ["Newtons", "Kilograms only", "Centimetres", "Litres"], "Weight is a force, so it is measured in newtons."],
        [2, "Gravity on the Moon", "On the Moon, an astronaut can jump higher because…", ["The Moon's gravity is weaker", "The Moon is made of cheese", "There is more air", "Astronauts have springs"], "Weaker gravity pulls less, so jumps go higher."],
        [2, "Everywhere on Earth", "Why don't people in Australia fall off the Earth?", ["Gravity pulls everyone towards the Earth's centre", "They hold on to trees", "They wear heavy shoes", "The Earth is flat"], "'Down' everywhere means towards the Earth's centre."],
        [1, "What is gravity?", "Gravity is a pushing force.", false, "Gravity is a pulling force."],
        [3, "Weight", "A bag of rice weighs 50 N on Earth. On the Moon (gravity about one-sixth), it would weigh…", ["Much less", "Much more", "Exactly the same", "Nothing at all"], "Weaker gravity means less weight. (Its mass, the amount of rice, stays the same.)"],
        [2, "Newton's apple", "Which scientist is famous for explaining gravity?", ["Isaac Newton", "Mary Anning", "Marie Curie", "Thomas Edison"], "Newton described how gravity works."],
        [3, "What is gravity?", "A ball is thrown up. Which force brings it back down?", ["Gravity", "Air pushing it down only", "Magnetism", "Light"], "Gravity slows the ball and pulls it back down."],
        [2, "Weight", "A forcemeter shows the weight of a bag of apples. The forcemeter is measuring the pull of…", ["Gravity", "Wind", "Friction", "Magnetism"], "The spring stretches because gravity pulls the apples down."]
      ]
    },
    {
      id: "s20", unit: "su5", title: "Friction", emoji: "🛝",
      mission: "Find out why things slow down, and how grip keeps us safe.",
      cards: [
        ["🛝", "What is friction?", "Friction is a force that acts when two surfaces rub. It slows moving things down and pushes against the movement."],
        ["🧊", "Smooth vs rough", "Smooth surfaces (ice, polished floors) have little friction. Rough surfaces (carpet, sandpaper) have more friction."],
        ["👟", "Useful friction", "Grip on shoe soles and tyres stops us slipping. Brakes use friction to stop bikes and cars."],
        ["🛢️", "Reducing friction", "Oil, water and wheels reduce friction. That's why a wet floor is slippery and why oil helps a bicycle chain."],
        ["🔥", "Friction makes heat", "Rub your hands together quickly and they warm up. Friction turns movement into heat."]
      ],
      qs: [
        [1, "What is friction?", "Friction is a force that…", ["Slows moving things down", "Makes things glow", "Pulls things to the Moon", "Makes sound only"], "Friction acts against movement."],
        [1, "Smooth vs rough", "Which surface has the MOST friction?", ["Sandpaper", "Ice", "Glass", "Polished tiles"], "Rough surfaces grip more."],
        [2, "Useful friction", "Why do trainers have bumpy soles?", ["To give more grip (friction)", "To look nice only", "To make them heavier", "To make noise"], "Bumps increase friction so you don't slip."],
        [2, "Reducing friction", "A wet floor is slippery because water…", ["Reduces friction", "Increases friction", "Is magnetic", "Is a solid"], "Water makes surfaces smoother so there is less grip."],
        [2, "Friction makes heat", "Rubbing your hands together makes them warm because of…", ["Friction", "Gravity", "Magnetism", "Light"], "Friction between your hands produces heat."],
        [1, "Useful friction", "Bicycle brakes use friction to stop the bike.", true, "Brake pads rub the wheel and slow it down."],
        [3, "Fair test", "Testing which floor makes a toy car go furthest: what changes?", ["The floor surface", "The car", "The height of the ramp", "The person timing"], "Change only the surface; keep the car and ramp the same."],
        [3, "Smooth vs rough", "Toy car distances: carpet 40 cm, wood 120 cm, tiles 150 cm. Which surface had the most friction?", ["Carpet", "Wood", "Tiles", "All the same"], "Shortest distance = most friction slowing the car."],
        [2, "Reducing friction", "Why do we put oil on a squeaky bicycle chain?", ["To reduce friction", "To make it sticky", "To change its colour", "To add gravity"], "Oil lets the parts slide smoothly."],
        [2, "Useful friction", "Why is it dangerous to run on a wet pool deck?", ["Less friction means you can slip", "More friction makes you stop", "Water is magnetic", "Gravity is weaker there"], "Wet surfaces have little friction."],
        [3, "Air resistance", "A parachute slows a falling person because of…", ["Air resistance (a kind of friction)", "Magnetism", "Light", "Extra gravity"], "Air pushes up against the large parachute."],
        [1, "Smooth vs rough", "An ice-skater glides easily because ice is…", ["Smooth and slippery", "Rough", "Sticky", "Magnetic"], "Ice has very little friction."]
      ]
    },
    {
      id: "s21", unit: "su5", title: "Amazing magnets", emoji: "🧲",
      mission: "Investigate how magnets attract and repel.",
      cards: [
        ["🧲", "Poles", "Every magnet has a north pole (N) and a south pole (S). The force is strongest at the poles."],
        ["🤝", "Attract", "Opposite poles attract (pull together): N and S stick."],
        ["🙅", "Repel", "Like poles repel (push apart): N and N, or S and S, push away from each other."],
        ["🪄", "Through things", "Magnetic force can work through paper, plastic, water and even your hand, without touching!"],
        ["🧭", "Compass", "A compass needle is a tiny magnet. It always points north–south, which helps people find their way."]
      ],
      qs: [
        [1, "Poles", "The two ends of a magnet are called…", ["Poles", "Corners", "Edges", "Tips"], "Every magnet has a north pole and a south pole."],
        [2, "Attract", "North pole + south pole will…", ["Attract", "Repel", "Do nothing", "Melt"], "Opposite poles attract."],
        [2, "Repel", "North pole + north pole will…", ["Repel", "Attract", "Stick forever", "Glow"], "Like poles repel."],
        [2, "Through things", "Can a magnet pick up a paper clip through a sheet of paper?", ["Yes, magnetic force passes through paper", "No, never", "Only if wet", "Only at night"], "Magnetism works through many non-magnetic materials."],
        [1, "Compass", "A compass needle points…", ["North–south", "Up to the sky", "To the nearest shop", "In a different direction every time"], "The needle is a magnet lined up with the Earth's magnetism."],
        [1, "Poles", "The pull of a magnet is strongest at its poles.", true, "Try it: more paper clips hang off the ends than the middle."],
        [3, "Repel", "Two ring magnets on a pencil float apart, one above the other. The facing poles must be…", ["The same (like poles)", "Opposite", "Not magnetic", "Touching"], "Like poles repel, pushing the top magnet up."],
        [3, "Testing strength", "Magnet A holds 12 paper clips in a chain, magnet B holds 5. Which is stronger?", ["Magnet A", "Magnet B", "Both equal", "Can't tell"], "More clips held means a stronger magnet."],
        [2, "Uses", "Where are magnets used at home?", ["Fridge door seals and fridge magnets", "Inside a banana", "In wooden chairs", "In glass cups"], "Fridge doors close tightly using magnetic strips."],
        [2, "Compass", "Who uses a compass?", ["Sailors and hikers finding their way", "Bakers", "Hairdressers", "Swimmers to stay dry"], "A compass shows direction."],
        [3, "Attract", "You bring the S pole of a magnet near a magnet's N pole and they snap together. Then you turn one around. What happens now?", ["They push apart", "They stick harder", "Nothing ever", "They melt"], "Turning one around makes the facing poles the same, so they repel."]
      ]
    },
    {
      id: "s22", unit: "su5", title: "Magnetic materials", emoji: "🔩",
      mission: "Test which materials magnets attract, and which they ignore.",
      cards: [
        ["🔩", "Magnetic metals", "Magnets attract iron, steel, nickel and cobalt. Iron and steel are the common ones."],
        ["🥫", "Not all metals!", "Aluminium (drink cans, foil), copper, gold, silver and brass are NOT magnetic."],
        ["🪵", "Non-metals", "Wood, plastic, glass, paper, rubber and fabric are never attracted to magnets."],
        ["♻️", "Recycling", "Recycling plants use big magnets to separate steel cans from aluminium cans."],
        ["🧪", "Predict, then test", "Scientists predict first, then test each object with a magnet and record the results in a table."]
      ],
      qs: [
        [1, "Magnetic metals", "Which material is magnetic?", ["Iron", "Wood", "Plastic", "Glass"], "Iron is attracted to magnets."],
        [2, "Not all metals!", "An aluminium drink can is…", ["Not magnetic", "Magnetic", "A magnet itself", "Made of iron"], "Aluminium is a metal, but it is not magnetic."],
        [2, "Not all metals!", "'All metals are magnetic.' This is…", ["False: only some metals, like iron and steel, are", "True", "True only for gold", "True for copper only"], "Copper, aluminium, gold and silver are not magnetic."],
        [1, "Non-metals", "A plastic ruler is attracted to a magnet.", false, "Plastic is not a magnetic material."],
        [2, "Recycling", "How do recycling centres separate steel cans from aluminium cans?", ["Using a big magnet", "By colour", "By smell", "Using water"], "The magnet pulls out the steel cans."],
        [3, "Predict, then test", "Which group would ALL be attracted to a magnet?", ["Steel spoon, iron nail, steel paper clip", "Copper coin, gold ring, foil", "Rubber, wood, glass", "Iron nail, plastic cup, paper"], "Steel and iron are magnetic materials."],
        [2, "Magnetic metals", "A steel paper clip is attracted because steel contains…", ["Iron", "Copper", "Sugar", "Water"], "Steel is made mostly from iron."],
        [3, "Predict, then test", "Sam predicts a 'silver-coloured' key will stick to a magnet. It doesn't. What could the key be made of?", ["Aluminium or brass with a silver colour", "Iron", "Steel", "Nickel"], "Colour doesn't tell us. Only testing shows if a metal is magnetic."],
        [1, "Non-metals", "Which is NOT attracted to a magnet?", ["A wooden pencil", "An iron nail", "A steel pin", "A nickel washer"], "Wood is non-magnetic."],
        [2, "Magnetic metals", "Nickel and cobalt are…", ["Magnetic metals", "Types of wood", "Gases", "Not metals"], "Along with iron, they are magnetic."],
        [3, "Uses", "A magnet is used to pick up spilled pins from a sewing box. Why does it work?", ["Steel pins are magnetic", "Pins are plastic", "Magnets attract everything", "The box is magnetic"], "Steel pins are attracted to the magnet."]
      ]
    },
    {
      id: "s23", unit: "su6", title: "The shape of the Earth, Sun and Moon", emoji: "🌍",
      mission: "Discover the shapes and sizes of our neighbours in space.",
      cards: [
        ["🌍", "Earth is a sphere", "The Earth is shaped like a ball: a sphere. Photos from space prove it."],
        ["☀️", "The Sun", "The Sun is a star: a huge, very hot ball of glowing gas. It is much, much bigger than the Earth but looks small because it is so far away."],
        ["🌙", "The Moon", "The Moon is a sphere of rock, smaller than the Earth. It orbits (travels around) the Earth."],
        ["⛵", "Clues from long ago", "Long ago, sailors saw ships disappear hull-first over the horizon. This clue showed the Earth is curved."],
        ["🔭", "Changing ideas", "Some people once believed the Earth was flat. Scientists' ideas change when they find new evidence."]
      ],
      qs: [
        [1, "Earth is a sphere", "What shape is the Earth?", ["A sphere (ball)", "Flat like a plate", "A cube", "A cone"], "The Earth is a sphere."],
        [1, "The Sun", "The Sun is a…", ["Star", "Planet", "Moon", "Comet"], "The Sun is our nearest star."],
        [2, "The Sun", "The Sun looks small in the sky because…", ["It is very far away", "It is tiny", "It is behind clouds", "It is cold"], "The Sun is huge, about 109 times wider than the Earth, but very far away."],
        [2, "The Moon", "The Moon orbits…", ["The Earth", "The Sun only", "Mars", "Nothing"], "The Moon travels around the Earth."],
        [2, "Sizes", "Put these in order of size, smallest first.", { order: ["Moon", "Earth", "Sun"] }, "The Moon is smallest, the Sun is by far the biggest."],
        [1, "The Moon", "The Moon is made of rock.", true, "The Moon is a rocky sphere covered with craters."],
        [3, "Clues from long ago", "A ship sailing away disappears from the bottom up. This shows…", ["The Earth's surface is curved", "The sea is deep", "The ship is sinking", "The Sun is setting"], "On a curved Earth, the lower part goes out of sight first."],
        [3, "Changing ideas", "Why did people change their idea that the Earth was flat?", ["New evidence like ship sightings and photos from space", "Someone shouted louder", "The Earth changed shape", "They got bored"], "Science ideas change when evidence shows something new."],
        [2, "Earth is a sphere", "Which best shows the Earth's real shape?", ["A globe", "A flat map", "A plate", "A box"], "A globe is a sphere like the Earth."],
        [1, "The Sun", "The Sun gives the Earth…", ["Light and heat", "Rain only", "Rocks", "Moonlight"], "Without the Sun, Earth would be dark and frozen."],
        [3, "The Moon", "The Moon shines in the night sky because…", ["It reflects sunlight", "It makes its own light", "It is on fire", "Streetlights shine on it"], "The Moon is like a mirror for sunlight."]
      ]
    },
    {
      id: "s24", unit: "su6", title: "The Moon", emoji: "🌕",
      mission: "Explore the Moon's surface and how it moves around the Earth.",
      cards: [
        ["🌑", "Craters", "The Moon's surface has dust, rocks and craters made by space rocks crashing into it."],
        ["🔁", "Orbit", "The Moon orbits the Earth about once every 28 days (roughly a month)."],
        ["🌗", "Spinning slowly", "The Moon spins at just the right speed so the same side always faces the Earth."],
        ["👨‍🚀", "Visiting the Moon", "In 1969, astronaut Neil Armstrong became the first person to walk on the Moon."],
        ["🏜️", "No air", "The Moon has no air and no liquid water. Astronauts must wear spacesuits to breathe."]
      ],
      qs: [
        [1, "Craters", "The holes on the Moon's surface are called…", ["Craters", "Rivers", "Oceans", "Caves"], "Craters were made by space rocks hitting the Moon."],
        [2, "Orbit", "How long does the Moon take to orbit the Earth?", ["About 28 days", "1 day", "1 year", "1 hour"], "About four weeks, close to a month."],
        [2, "No air", "Why do astronauts wear spacesuits on the Moon?", ["There is no air to breathe", "It is raining", "To look smart", "Because of mosquitoes"], "There is no air on the Moon."],
        [2, "Visiting the Moon", "Who was the first person to walk on the Moon?", ["Neil Armstrong", "Isaac Newton", "Mary Anning", "Marco Polo"], "Neil Armstrong walked on the Moon in 1969."],
        [1, "No air", "There are rivers of water on the Moon's surface.", false, "The Moon has no liquid water flowing on its surface."],
        [3, "Spinning slowly", "Why do we always see the same side of the Moon?", ["It spins once for every orbit, so the same side faces Earth", "It doesn't move at all", "The other side is invisible", "Earth blocks it"], "Its spin and orbit take the same time."],
        [3, "Orbit", "About how many times does the Moon orbit the Earth in a year?", ["About 13", "About 365", "About 2", "About 100"], "365 ÷ 28 is about 13."],
        [2, "Craters", "What made most of the Moon's craters?", ["Space rocks crashing into it", "Rain", "Rivers", "Moon animals digging"], "Meteorites hit the Moon and left craters."],
        [1, "Orbit", "The Moon travels around the…", ["Earth", "Moon", "Stars", "Clouds"], "That path is called an orbit."],
        [2, "No air", "Footprints left on the Moon in 1969 are still there because…", ["There is no wind or rain to wash them away", "They are painted", "Someone guards them", "They are made of metal"], "With no air, there's no weather to erase them."]
      ]
    },
    {
      id: "s25", unit: "su6", title: "The phases of the Moon", emoji: "🌓",
      mission: "Find out why the Moon seems to change shape each month.",
      cards: [
        ["🌒", "Phases", "The Moon seems to change shape over a month. These shapes are called phases."],
        ["☀️", "Why phases happen", "The Sun always lights half the Moon. As the Moon orbits the Earth, we see different amounts of its lit half."],
        ["🌑", "New moon to full moon", "New moon (dark) → crescent → first quarter (half) → gibbous → full moon (whole circle), then back again."],
        ["📅", "A monthly pattern", "A full cycle from new moon to new moon takes about 29½ days."],
        ["🏮", "Festivals", "Many festivals follow the Moon: Mid-Autumn Festival is on a full moon, and Hari Raya Puasa starts when the new crescent moon is seen."]
      ],
      qs: [
        [1, "Phases", "The changing shapes of the Moon are called…", ["Phases", "Craters", "Orbits", "Eclipses"], "Each shape is a phase."],
        [2, "Why phases happen", "The Moon seems to change shape because…", ["We see different amounts of its sunlit half as it orbits", "It is being eaten", "Clouds cover parts of it", "It shrinks and grows"], "The Moon itself doesn't change; our view of its lit side does."],
        [2, "New moon to full moon", "When we see the whole round face lit up, it is a…", ["Full moon", "New moon", "Crescent moon", "Half moon"], "A full moon is a whole bright circle."],
        [2, "New moon to full moon", "A thin curved sliver of Moon is called a…", ["Crescent", "Full moon", "Gibbous", "Sphere"], "Crescents look like a curved slice."],
        [3, "New moon to full moon", "Put the phases in order, starting from new moon.", { order: ["New moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full moon"] }, "The lit part grows ('waxes') from new to full."],
        [1, "A monthly pattern", "The Moon's phases repeat about every month.", true, "About every 29½ days."],
        [2, "New moon to full moon", "During a new moon, the Moon looks…", ["Dark: we can hardly see it", "Completely bright", "Half lit", "Red"], "The lit side faces away from us."],
        [3, "Why phases happen", "How much of the Moon is lit by the Sun at any time?", ["Always half", "None", "All of it", "A different amount every day"], "The Sun always lights half; we just see more or less of that half."],
        [2, "Festivals", "Mid-Autumn Festival (mooncakes and lanterns) is held on a…", ["Full moon", "New moon", "Rainy day", "Crescent moon"], "It is celebrated on the 15th day of the 8th lunar month, a full moon."],
        [3, "A monthly pattern", "Today is a full moon. About how many days until the next full moon?", "29", "A full cycle is about 29½ days, so about 29 or 30 days."],
        [1, "Why phases happen", "The Moon makes its own light.", false, "It reflects sunlight."]
      ]
    }
  ]
};
