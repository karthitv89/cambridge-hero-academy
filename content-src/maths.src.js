module.exports = {
  book: "Cambridge Primary Mathematics Learner's Book 3 (2nd edition)",
  units: [
    { id: "mu1", num: 1, name: "Term 1 · Numbers, data and shapes", power: "Number Ninja", color: "#E23744", icon: "🔢" },
    { id: "mu2", num: 2, name: "Term 2 · Fractions, time and calculating", power: "Calculation Captain", color: "#2F5BEA", icon: "➗" },
    { id: "mu3", num: 3, name: "Term 3 · Measures, angles, chance and patterns", power: "Pattern Master", color: "#17955A", icon: "📐" }
  ],
  chapters: [
    {
      id: "m1", unit: "mu1", title: "Numbers to 1000", emoji: "💯",
      mission: "Master hundreds, tens and ones; compare, order, estimate and round.",
      cards: [
        ["🧱", "Hundreds, tens, ones", "In 327 the 3 means 3 hundreds (300), the 2 means 2 tens (20) and the 7 means 7 ones. 327 = 300 + 20 + 7."],
        ["⚖️", "Comparing", "Use < (less than) and > (more than). Compare hundreds first, then tens, then ones: 452 > 425."],
        ["🔄", "Counting in steps", "Count on or back in 1s, 10s and 100s: 385, 395, 405… or 640, 540, 440…"],
        ["🎯", "Rounding to 10", "Look at the ones digit: 0–4 round down, 5–9 round up. 74 → 70, 75 → 80."],
        ["💯", "Rounding to 100", "Look at the tens digit: 0–4 round down, 5–9 round up. 349 → 300, 350 → 400."]
      ],
      qs: [
        [1, "Place value", "What is the value of the 4 in 742?", ["40", "4", "400", "742"], "The 4 is in the tens place, so it is worth 40."],
        [1, "Place value", "Write 5 hundreds, 0 tens and 8 ones as a number.", "508", "500 + 0 + 8 = 508. The 0 holds the tens place."],
        [1, "Number words", "Which number is 'six hundred and thirty-one'?", ["631", "613", "6031", "361"], "Six hundred = 600, thirty-one = 31, so 631."],
        [2, "Place value", "296 = 200 + __ + 6. What is missing?", "90", "The 9 is in the tens place: 90."],
        [2, "Comparing", "Which is greater: 518 or 581?", ["581", "518", "They are equal", "Can't tell"], "Same hundreds; compare tens: 8 tens > 1 ten."],
        [2, "Ordering", "Put these in order, smallest first.", { order: ["209", "290", "902", "920"] }, "Compare hundreds first, then tens."],
        [1, "Counting in steps", "What is 10 more than 395?", "405", "395 + 10 = 405. The tens go over 9, so the hundreds go up."],
        [2, "Counting in steps", "What is 100 less than 1000?", "900", "1000 − 100 = 900."],
        [2, "Rounding to 10", "Round 67 to the nearest 10.", "70", "The ones digit is 7 (5 or more), so round up to 70."],
        [2, "Rounding to 100", "Round 349 to the nearest 100.", "300", "The tens digit is 4, so round down to 300."],
        [3, "Rounding to 100", "Round 850 to the nearest 100.", "900", "The tens digit is 5, so we round up."],
        [2, "Estimating", "About how many people? 'There are 198 people at the hawker centre.' The best estimate is…", ["About 200", "About 100", "About 1000", "About 20"], "198 rounds to 200."],
        [3, "Comparing", "Which sign makes this true? 607 __ 670", ["<", ">", "="], "607 has 0 tens, 670 has 7 tens, so 607 < 670."],
        [3, "Place value", "Using the digits 3, 8 and 1 once each, what is the LARGEST number you can make?", "831", "Put the biggest digit in the hundreds place: 831."],
        [3, "Number line", "A number line goes from 400 to 500. Which number is exactly halfway?", "450", "Halfway between 400 and 500 is 450."],
        [1, "Counting in steps", "Count back in 100s: 870, 770, 670, __", "570", "Each step takes away 100."]
      ]
    },
    {
      id: "m2", unit: "mu1", title: "Statistics: tally charts and frequency tables", emoji: "📋",
      mission: "Collect data with tally marks and read frequency tables.",
      cards: [
        ["✏️", "Tally marks", "Make one stroke for each item. Every fifth stroke goes across the other four, making a “gate” of 5. This makes counting easy."],
        ["📋", "Frequency table", "A frequency table shows how many times each thing happens. Frequency means 'how many'."],
        ["❓", "Asking questions", "Data helps answer questions like 'What is our class's favourite fruit?'"],
        ["🔎", "Reading data", "Find the most popular (largest frequency) and least popular (smallest frequency). Find differences by subtracting."],
        ["➕", "Totals", "Add all the frequencies to find how many were counted altogether."]
      ],
      qs: [
        [1, "Tally marks", "A tally shows 2 full gates and 3 single marks. What number is that?", "13", "Each gate is 5: 5 + 5 + 3 = 13."],
        [1, "Tally marks", "How many tally marks are in one complete gate (bundle)?", "5", "Four strokes and one across make 5."],
        [2, "Frequency table", "Frequency means…", ["How many times something happens", "How fast something is", "How heavy something is", "The colour of a chart"], "Frequency is a count."],
        [2, "Reading data", "Favourite fruit: mango 9, durian 4, banana 7, apple 5. Which is most popular?", ["Mango", "Durian", "Banana", "Apple"], "Mango has the biggest frequency, 9."],
        [2, "Reading data", "Using the same data, how many more children chose mango than durian?", "5", "9 − 4 = 5."],
        [2, "Totals", "Using the same data (9, 4, 7, 5), how many children were asked altogether?", "25", "9 + 4 + 7 + 5 = 25."],
        [3, "Tally marks", "Which tally shows 17?", ["3 gates and 2 marks", "2 gates and 4 marks", "3 gates and 3 marks", "1 gate and 7 marks"], "Three 5s make 15, plus 2 more = 17."],
        [1, "Tally marks", "Tally marks are grouped in fives to make counting quicker.", true, "You can count 5, 10, 15… instead of one by one."],
        [3, "Reading data", "Pets: cats 6, dogs 6, fish 3. Which statement is true?", ["Cats and dogs are equally popular", "Fish are most popular", "Dogs are least popular", "There are 12 pets"], "Cats and dogs both have 6. (Total is 15.)"],
        [2, "Asking questions", "Which question can be answered with a tally chart?", ["What is the most common way our class travels to school?", "How tall is the Merlion?", "What will the weather be next year?", "What is 5 × 5?"], "Count each way of travel with tallies."],
        [3, "Reading data", "MRT 8, bus 11, car 5, walk 6. How many children did NOT come by bus?", "19", "8 + 5 + 6 = 19 (or 30 − 11)."],
        [2, "Tally marks", "How would you show 8 with tallies?", ["1 gate and 3 marks", "8 marks in a row with no gate", "2 gates", "1 gate and 4 marks"], "One gate of 5, then 3 more."]
      ]
    },
    {
      id: "m3", unit: "mu1", title: "Addition, subtraction and money", emoji: "💵",
      mission: "Add and subtract 2- and 3-digit numbers, and work with dollars and cents.",
      cards: [
        ["➕", "Adding", "Add ones, then tens, then hundreds. 243 + 125 = 368. Partition to make it easy: 243 + 100 + 20 + 5."],
        ["➖", "Subtracting", "Counting on is handy for subtraction: 302 − 298: count on from 298 to 302 = 4."],
        ["🔁", "Inverse", "Addition and subtraction undo each other. If 45 + 30 = 75, then 75 − 30 = 45. Use the inverse to check."],
        ["💵", "Money", "Singapore money: 100 cents = $1. $2.45 means 2 dollars and 45 cents."],
        ["🧾", "Change", "Change = money given − cost. Pay $5 for something costing $3.60: count on 40c to $4, then $1 to $5. Change = $1.40."]
      ],
      qs: [
        [1, "Adding", "243 + 125 = ?", "368", "Hundreds 200+100=300, tens 40+20=60, ones 3+5=8."],
        [1, "Subtracting", "68 − 25 = ?", "43", "Tens: 60−20=40; ones: 8−5=3."],
        [2, "Adding", "456 + 30 = ?", "486", "Only the tens change: 5 tens + 3 tens = 8 tens."],
        [2, "Subtracting", "Use counting on: 503 − 497 = ?", "6", "From 497 to 500 is 3, to 503 is 3 more: 6."],
        [2, "Inverse", "If 128 + 47 = 175, what is 175 − 47?", "128", "Subtraction undoes addition."],
        [1, "Money", "How many cents make one dollar?", "100", "$1 = 100 cents."],
        [2, "Money", "$3.25 is the same as how many cents?", "325", "3 dollars = 300 cents, plus 25 cents."],
        [2, "Change", "You pay $5 for a drink costing $1.80. How much change in cents?", "320", "$5.00 − $1.80 = $3.20 = 320 cents."],
        [3, "Money", "Chicken rice $4.50 and a drink $1.20. Total in cents?", "570", "$4.50 + $1.20 = $5.70 = 570 cents."],
        [2, "Adding", "What is 99 + 46? (Hint: add 100, take away 1.)", "145", "46 + 100 = 146, then − 1 = 145."],
        [3, "Word problems", "A library had 350 books. 125 were borrowed. How many are left?", "225", "350 − 125 = 225."],
        [3, "Estimating", "Estimate first: 398 + 205 is about…", ["600", "500", "700", "200"], "400 + 200 = 600."],
        [1, "Money", "Which coin is worth the most?", ["$1", "50¢", "20¢", "10¢"], "$1 is 100 cents."],
        [3, "Word problems", "Mei has 47 stickers. Ravi has 28 more than Mei. How many does Ravi have?", "75", "47 + 28 = 75."],
        [2, "Inverse", "__ + 36 = 90. What is the missing number?", "54", "90 − 36 = 54."]
      ]
    },
    {
      id: "m4", unit: "mu1", title: "3D shapes", emoji: "🧊",
      mission: "Name 3D shapes and count their faces, edges and vertices.",
      cards: [
        ["🧊", "Faces, edges, vertices", "A face is a flat (or curved) surface. An edge is where two faces meet. A vertex is a corner where edges meet."],
        ["📦", "Cube and cuboid", "A cube has 6 square faces, 12 edges, 8 vertices. A cuboid has 6 rectangular faces (some may be square), 12 edges, 8 vertices."],
        ["⛺", "Prisms", "A prism has the same shape all the way through. A triangular prism has 2 triangle faces and 3 rectangles."],
        ["🔺", "Pyramids", "A pyramid has a base and triangle faces meeting at a point. A square-based pyramid has 5 faces, 8 edges and 5 vertices."],
        ["⚽", "Curved shapes", "A sphere is a ball. A cylinder (tin) has 2 circle faces. A cone (ice-cream cone) has 1 circle face and a point."]
      ],
      qs: [
        [1, "Cube and cuboid", "How many faces does a cube have?", "6", "Top, bottom, front, back, left, right."],
        [2, "Cube and cuboid", "How many edges does a cube have?", "12", "4 on top, 4 on the bottom and 4 going up."],
        [2, "Cube and cuboid", "How many vertices does a cuboid have?", "8", "4 corners on top and 4 on the bottom."],
        [1, "Curved shapes", "A football is the shape of a…", ["Sphere", "Cube", "Cylinder", "Cone"], "A sphere is perfectly round."],
        [1, "Curved shapes", "A tin of beans is a…", ["Cylinder", "Cone", "Pyramid", "Cube"], "A cylinder has two circle faces and a curved surface."],
        [2, "Pyramids", "How many faces does a square-based pyramid have?", "5", "1 square base + 4 triangles = 5."],
        [3, "Pyramids", "How many vertices does a square-based pyramid have?", "5", "4 at the base and 1 at the top."],
        [2, "Prisms", "A triangular prism has how many triangle faces?", "2", "One at each end. The other 3 faces are rectangles."],
        [2, "Curved shapes", "Which shape has exactly one vertex (point) and a circular face?", ["Cone", "Cylinder", "Sphere", "Cube"], "Like an ice-cream cone."],
        [1, "Faces, edges, vertices", "A vertex is…", ["A corner where edges meet", "A flat surface", "A straight line", "The inside of a shape"], "Vertices are corners."],
        [3, "Prisms", "How many edges does a triangular prism have?", "9", "3 on each triangle end (6) plus 3 joining them."],
        [2, "Cube and cuboid", "A cube is a special cuboid with all faces…", ["Square", "Triangle", "Circle", "Hexagon"], "All 6 faces of a cube are identical squares."],
        [3, "Curved shapes", "Which shape will roll AND stack neatly?", ["Cylinder", "Sphere", "Cube", "Pyramid"], "A cylinder rolls on its curved side and stacks on its flat faces."],
        [1, "Curved shapes", "A sphere has no edges.", true, "A sphere has one curved surface and no edges or vertices."]
      ]
    },
    {
      id: "m5", unit: "mu1", title: "Multiplication and division", emoji: "✖️",
      mission: "Connect the 2×, 4× and 8× tables, and the 3×, 6× and 9× tables.",
      cards: [
        ["🔢", "Equal groups", "3 × 4 means 3 groups of 4 = 12. Multiplication is repeated addition."],
        ["🔁", "Any order", "3 × 4 = 4 × 3. Multiplication can be done in any order (it is commutative)."],
        ["➗", "Division", "12 ÷ 3 = 4 means sharing 12 into 3 equal groups, or finding how many 3s are in 12. Division undoes multiplication."],
        ["2️⃣", "Double, double, double", "4× is double 2×; 8× is double 4×. 3 × 8: double 3 = 6, double 6 = 12, double 12 = 24."],
        ["3️⃣", "The 3, 6, 9 family", "6× is double 3×. 9× is 3 lots of 3×. 9 × 7 = 63; digits of 9× answers add to 9 (6 + 3 = 9)."]
      ],
      qs: [
        [1, "Tables", "4 × 5 = ?", "20", "4 groups of 5 = 20."],
        [1, "Tables", "3 × 6 = ?", "18", "3 groups of 6 = 18."],
        [2, "Double, double, double", "If 2 × 7 = 14, what is 4 × 7?", "28", "4× is double 2×: double 14 = 28."],
        [2, "Double, double, double", "8 × 6 = ?", "48", "Double 6 = 12, double 12 = 24, double 24 = 48."],
        [2, "The 3, 6, 9 family", "If 3 × 8 = 24, what is 6 × 8?", "48", "6× is double 3×."],
        [2, "The 3, 6, 9 family", "9 × 4 = ?", "36", "Check: 3 + 6 = 9 ✔."],
        [1, "Division", "20 ÷ 4 = ?", "5", "4 × 5 = 20, so 20 ÷ 4 = 5."],
        [2, "Division", "48 ÷ 8 = ?", "6", "8 × 6 = 48."],
        [2, "Any order", "5 × 9 is the same as…", ["9 × 5", "5 + 9", "9 − 5", "5 ÷ 9"], "Multiplication works in any order."],
        [3, "Word problems", "Durians are sold in bags of 3. How many durians in 8 bags?", "24", "8 × 3 = 24."],
        [3, "Word problems", "36 children get into teams of 6. How many teams?", "6", "36 ÷ 6 = 6."],
        [3, "Division", "17 ÷ 4 = 4 remainder __", "1", "4 × 4 = 16, and 17 − 16 = 1 left over."],
        [1, "Division", "Division and multiplication are inverses (they undo each other).", true, "6 × 7 = 42 so 42 ÷ 7 = 6."],
        [2, "The 3, 6, 9 family", "Which number is in BOTH the 3× and 4× tables?", ["12", "10", "14", "9"], "3 × 4 = 12 and 4 × 3 = 12."],
        [3, "Tables", "Which is NOT a multiple of 8?", ["30", "32", "40", "56"], "8 × 4 = 32, 8 × 5 = 40, 8 × 7 = 56, but 30 is not."]
      ]
    },
    {
      id: "m6", unit: "mu1", title: "Measurement, area and perimeter", emoji: "📏",
      mission: "Measure lengths, walk around shapes for perimeter, and count squares for area.",
      cards: [
        ["📏", "Units of length", "Millimetres (mm), centimetres (cm), metres (m), kilometres (km). 100 cm = 1 m. 1000 m = 1 km. 10 mm = 1 cm."],
        ["🔲", "Perimeter", "Perimeter is the distance all the way around a shape. Add all the side lengths."],
        ["🟩", "Area", "Area is the space inside a flat shape. Count the squares that cover it."],
        ["🎯", "Choose the unit", "Pencil → cm. Classroom → m. Singapore to Johor → km. Ant → mm."],
        ["📐", "2D shapes", "Triangles have 3 sides, quadrilaterals 4, pentagons 5, hexagons 6, octagons 8."]
      ],
      qs: [
        [1, "Units of length", "How many centimetres are in 1 metre?", "100", "1 m = 100 cm."],
        [2, "Units of length", "How many metres are in 1 kilometre?", "1000", "1 km = 1000 m."],
        [2, "Choose the unit", "Best unit to measure the length of a pencil?", ["Centimetres", "Kilometres", "Metres", "Litres"], "Pencils are about 15–18 cm long."],
        [2, "Perimeter", "A rectangle is 5 cm long and 3 cm wide. What is its perimeter in cm?", "16", "5 + 3 + 5 + 3 = 16 cm."],
        [2, "Perimeter", "A square has sides of 4 m. Perimeter in m?", "16", "4 sides × 4 m = 16 m."],
        [2, "Area", "A rectangle is covered by 3 rows of 4 squares. Area in squares?", "12", "3 × 4 = 12 squares."],
        [1, "Area", "Area measures…", ["The space inside a shape", "The distance around a shape", "How heavy a shape is", "How tall a shape is"], "Perimeter goes around; area is inside."],
        [3, "Perimeter", "An equilateral triangle has a perimeter of 24 cm. How long is each side?", "8", "3 equal sides: 24 ÷ 3 = 8 cm."],
        [2, "2D shapes", "A shape with 6 straight sides is a…", ["Hexagon", "Pentagon", "Octagon", "Square"], "Hexa = 6, like a honeycomb cell."],
        [2, "Units of length", "350 cm is the same as…", ["3 m 50 cm", "35 m", "3 m 5 cm", "350 m"], "300 cm = 3 m, plus 50 cm."],
        [3, "Area", "Two shapes: A covers 10 squares, B covers 14 squares. How many more squares does B cover?", "4", "14 − 10 = 4."],
        [1, "Choose the unit", "The distance from Jurong to Changi is best measured in kilometres.", true, "Long distances are measured in km."],
        [3, "Perimeter", "A rectangle has a perimeter of 20 cm and a length of 6 cm. What is its width?", "4", "6 + 6 = 12; 20 − 12 = 8; 8 ÷ 2 = 4 cm."],
        [2, "Units of length", "How many millimetres are in 1 cm?", "10", "1 cm = 10 mm."]
      ]
    },
    {
      id: "m7", unit: "mu2", title: "Fractions of shapes", emoji: "🍕",
      mission: "Find halves, quarters, thirds and more, and spot equivalent fractions.",
      cards: [
        ["🍕", "Equal parts", "A fraction is part of a whole split into EQUAL parts. Unequal pieces are not fractions."],
        ["🔢", "Numerator and denominator", "In ¾, the bottom number (denominator 4) says how many equal parts; the top (numerator 3) says how many we take."],
        ["🧩", "Unit fractions", "A unit fraction has 1 on top: ½, ⅓, ¼, ⅕, ⅒. The bigger the denominator, the smaller the piece."],
        ["⚖️", "Equivalent fractions", "Some fractions are worth the same: ½ = 2/4 = 4/8. Shade them and compare."],
        ["🥧", "Whole", "When all parts are taken, you have a whole: 4/4 = 1, 3/3 = 1."]
      ],
      qs: [
        [1, "Equal parts", "A pizza cut into 4 equal pieces. One piece is…", ["One quarter (¼)", "One half (½)", "One third (⅓)", "One whole"], "1 of 4 equal parts = ¼."],
        [1, "Numerator and denominator", "In the fraction 2/5, the denominator is…", "5", "The bottom number tells how many equal parts."],
        [2, "Unit fractions", "Which is the biggest piece?", ["½", "¼", "⅛", "⅒"], "Fewer pieces means each piece is bigger."],
        [2, "Equivalent fractions", "Which is equal to ½?", ["2/4", "1/4", "2/3", "3/4"], "2 out of 4 equal parts is half."],
        [2, "Equal parts", "A cake is cut into 3 pieces of different sizes. Is each piece one third?", ["No, the pieces must be equal", "Yes", "Only the biggest", "Only if it is chocolate"], "Fractions need equal parts."],
        [2, "Numerator and denominator", "A shape has 8 equal parts and 3 are shaded. What fraction is shaded?", ["3/8", "8/3", "5/8", "3/5"], "3 shaded out of 8 equal parts."],
        [2, "Whole", "How many quarters make a whole?", "4", "4/4 = 1 whole."],
        [3, "Equivalent fractions", "How many eighths are the same as one half?", "4", "½ = 4/8."],
        [3, "Unit fractions", "Put in order, smallest first.", { order: ["1/10", "1/5", "1/3", "1/2"] }, "Bigger denominator → smaller piece."],
        [1, "Equal parts", "⅓ means 1 of 3 equal parts.", true, "Thirds split a whole into 3 equal parts."],
        [3, "Whole", "A shape has 5 equal parts and 2 are shaded. What fraction is NOT shaded?", ["3/5", "2/5", "5/3", "1/5"], "5 − 2 = 3 parts unshaded."],
        [2, "Equivalent fractions", "2/6 is equal to…", ["1/3", "1/2", "2/3", "1/6"], "2 out of 6 is the same as 1 out of 3."]
      ]
    },
    {
      id: "m8", unit: "mu2", title: "Time", emoji: "⏰",
      mission: "Read clocks to 5 minutes, and use days, weeks, months and years.",
      cards: [
        ["🕒", "Clock hands", "The short hand shows the hour. The long hand shows minutes. Each number on the clock is 5 minutes for the long hand."],
        ["🕧", "Past and to", "Quarter past 3 = 3:15. Half past 3 = 3:30. Quarter to 4 = 3:45."],
        ["⏱️", "Units of time", "60 seconds = 1 minute. 60 minutes = 1 hour. 24 hours = 1 day. 7 days = 1 week."],
        ["📅", "Calendar", "12 months = 1 year. A year has 365 days (366 in a leap year). February has 28 days (29 in a leap year)."],
        ["🌙", "a.m. and p.m.", "a.m. is from midnight to midday; p.m. is from midday to midnight. School starts in the a.m."]
      ],
      qs: [
        [1, "Units of time", "How many minutes are in 1 hour?", "60", "1 hour = 60 minutes."],
        [1, "Units of time", "How many days are in 1 week?", "7", "Monday to Sunday."],
        [2, "Past and to", "Half past 7 written in digits is…", ["7:30", "7:50", "6:30", "7:15"], "Half an hour = 30 minutes."],
        [2, "Past and to", "Quarter to 9 is…", ["8:45", "9:15", "9:45", "8:15"], "15 minutes before 9:00 is 8:45."],
        [2, "Clock hands", "The long hand points at 4. How many minutes past the hour?", "20", "Each number is 5 minutes: 4 × 5 = 20."],
        [2, "Calendar", "How many months are in a year?", "12", "January to December."],
        [2, "a.m. and p.m.", "Lunch at 12:30 in the afternoon is…", ["12:30 p.m.", "12:30 a.m.", "0:30 a.m.", "Midnight"], "After midday is p.m."],
        [3, "Durations", "A film starts at 2:15 p.m. and ends at 3:45 p.m. How many minutes long is it?", "90", "2:15 to 3:15 = 60 min, to 3:45 = 30 more: 90 minutes."],
        [3, "Calendar", "How many days are in a leap year?", "366", "February gets an extra day: 29 days."],
        [1, "Units of time", "There are 24 hours in one day.", true, "Midnight to midnight is 24 hours."],
        [2, "Calendar", "Which month comes right after March?", ["April", "May", "February", "June"], "Jan, Feb, Mar, Apr…"],
        [3, "Durations", "School starts at 7:30 a.m. Ravi arrives 25 minutes early. What time does he arrive?", ["7:05 a.m.", "7:55 a.m.", "7:25 a.m.", "8:05 a.m."], "7:30 − 25 minutes = 7:05."],
        [2, "Units of time", "How many seconds are in 1 minute?", "60", "1 minute = 60 seconds."]
      ]
    },
    {
      id: "m9", unit: "mu2", title: "More addition and subtraction", emoji: "🧮",
      mission: "Regroup tens, reorder numbers and find complements.",
      cards: [
        ["🔁", "Regrouping", "When ones add up to 10 or more, regroup 10 ones as 1 ten: 47 + 38: 7 + 8 = 15 → 5 ones, carry 1 ten."],
        ["🔀", "Reordering", "Add in any order to make it easy: 25 + 37 + 75 = (25 + 75) + 37 = 137."],
        ["🤝", "Complements", "Number bonds to 100: 63 + 37 = 100. Pairs of multiples of 10: 40 + 60 = 100. To 1000: 350 + 650 = 1000."],
        ["⬇️", "Subtracting with regrouping", "62 − 27: can't do 2 − 7, so exchange 1 ten for 10 ones: 12 − 7 = 5, 5 tens − 2 tens = 3 tens → 35."],
        ["✅", "Check", "Check subtraction with addition: 35 + 27 = 62 ✔."]
      ],
      qs: [
        [1, "Regrouping", "47 + 38 = ?", "85", "7 + 8 = 15: write 5, regroup 1 ten. 4 + 3 + 1 = 8 tens."],
        [2, "Regrouping", "256 + 137 = ?", "393", "6 + 7 = 13; 5 + 3 + 1 = 9; 2 + 1 = 3."],
        [2, "Subtracting with regrouping", "62 − 27 = ?", "35", "Exchange a ten: 12 − 7 = 5, 5 − 2 = 3."],
        [2, "Subtracting with regrouping", "341 − 125 = ?", "216", "11 − 5 = 6; 3 − 2 = 1; 3 − 1 = 2."],
        [1, "Complements", "63 + __ = 100", "37", "63 + 37 = 100."],
        [2, "Complements", "450 + __ = 1000", "550", "450 + 550 = 1000."],
        [2, "Reordering", "Easiest way to add 25 + 48 + 75?", ["(25 + 75) + 48", "(25 + 48) + 75", "Count in ones", "Guess"], "25 + 75 = 100, then + 48 = 148."],
        [3, "Reordering", "36 + 19 + 64 + 1 = ?", "120", "(36 + 64) + (19 + 1) = 100 + 20 = 120."],
        [3, "Word problems", "A stall sold 186 curry puffs in the morning and 247 in the afternoon. Total?", "433", "186 + 247 = 433."],
        [3, "Word problems", "A train has 500 seats. 268 are taken. How many are empty?", "232", "500 − 268 = 232."],
        [1, "Check", "You can check 62 − 27 = 35 by working out 35 + 27.", true, "Addition is the inverse of subtraction."],
        [2, "Complements", "Which pair makes 100?", ["72 and 28", "72 and 38", "60 and 50", "45 and 65"], "72 + 28 = 100."],
        [3, "Missing numbers", "__ − 145 = 300", "445", "Inverse: 300 + 145 = 445."]
      ]
    },
    {
      id: "m10", unit: "mu2", title: "Graphs", emoji: "📊",
      mission: "Read and draw pictograms, bar charts, Venn and Carroll diagrams.",
      cards: [
        ["🖼️", "Pictograms", "A pictogram uses pictures. Check the key: if 🍎 = 2 apples, then 🍎🍎🍎 = 6."],
        ["📊", "Bar charts", "Bars show amounts. Read the top of each bar across to the scale. Scales can go up in 1s, 2s, 5s or 10s."],
        ["⭕", "Venn diagrams", "Circles sort things. Items in the overlap belong to BOTH groups; outside the circles belong to neither."],
        ["🔲", "Carroll diagrams", "A table that sorts by two yes/no questions, like 'even / not even' and 'more than 50 / not more than 50'."],
        ["🔍", "Asking questions", "Use graphs to answer questions: most, least, how many more, total."]
      ],
      qs: [
        [2, "Pictograms", "Key: ⭐ = 5 children. ⭐⭐⭐⭐ means how many children?", "20", "4 × 5 = 20."],
        [3, "Pictograms", "Key: ⭐ = 4 children. How many children does ⭐⭐ and half a star show?", "10", "2 × 4 = 8, half a star = 2, total 10."],
        [2, "Bar charts", "On a bar chart, the scale goes up in 2s. A bar stops halfway between 8 and 10. Its value is…", "9", "Halfway between 8 and 10 is 9."],
        [2, "Venn diagrams", "In a Venn diagram, where do items that fit BOTH groups go?", ["In the overlap", "Outside both circles", "In the left circle only", "In the title"], "The overlap belongs to both circles."],
        [2, "Venn diagrams", "Circles: 'multiples of 2' and 'multiples of 5'. Where does 10 go?", ["In the overlap", "Only multiples of 2", "Only multiples of 5", "Outside"], "10 is a multiple of both 2 and 5."],
        [2, "Carroll diagrams", "A Carroll diagram has 'even' and 'not even'. Where does 7 go?", ["Not even", "Even", "Both", "Neither"], "7 is odd (not even)."],
        [3, "Venn diagrams", "Circles: 'has 4 legs' and 'can swim'. Where does a frog go?", ["Overlap", "Has 4 legs only", "Can swim only", "Outside both"], "Frogs have 4 legs and can swim."],
        [3, "Bar charts", "Bar chart: football 12, badminton 7, swimming 9. How many more chose football than badminton?", "5", "12 − 7 = 5."],
        [1, "Pictograms", "Every pictogram must have a key.", true, "The key tells you what each picture is worth."],
        [2, "Bar charts", "The tallest bar on a bar chart shows the…", ["Most popular / biggest amount", "Least popular", "Middle amount", "Title"], "Tallest = biggest value."],
        [3, "Venn diagrams", "Circles: 'odd numbers' and 'less than 10'. Where does 12 go?", ["Outside both circles", "Overlap", "Odd only", "Less than 10 only"], "12 is even and not less than 10, so it fits neither."],
        [2, "Carroll diagrams", "Carroll diagram rows: 'red' / 'not red'; columns: 'fruit' / 'not fruit'. A strawberry goes in…", ["Red and fruit", "Not red and fruit", "Red and not fruit", "Not red and not fruit"], "A strawberry is red and a fruit."]
      ]
    },
    {
      id: "m11", unit: "mu2", title: "More multiplication and division", emoji: "🔢",
      mission: "Multiply by 10, use arrays, and solve trickier division.",
      cards: [
        ["🔟", "Times 10", "Multiplying by 10 moves digits one place to the left: 23 × 10 = 230."],
        ["▦", "Arrays", "An array is rows and columns. 3 rows of 5 = 3 × 5 = 15 = 5 × 3."],
        ["🧩", "Partition to multiply", "14 × 3 = (10 × 3) + (4 × 3) = 30 + 12 = 42."],
        ["🍬", "Remainders", "25 sweets shared by 4: each gets 6, with 1 left over. 25 ÷ 4 = 6 r 1."],
        ["🔁", "Fact families", "From 6 × 7 = 42 we also know 7 × 6 = 42, 42 ÷ 7 = 6 and 42 ÷ 6 = 7."]
      ],
      qs: [
        [1, "Times 10", "23 × 10 = ?", "230", "Each digit moves one place left."],
        [2, "Times 10", "450 ÷ 10 = ?", "45", "Dividing by 10 moves digits one place right."],
        [2, "Arrays", "An array has 4 rows of 6. How many altogether?", "24", "4 × 6 = 24."],
        [2, "Partition to multiply", "14 × 3 = ?", "42", "10 × 3 = 30, 4 × 3 = 12, 30 + 12 = 42."],
        [3, "Partition to multiply", "23 × 4 = ?", "92", "20 × 4 = 80, 3 × 4 = 12, 80 + 12 = 92."],
        [2, "Remainders", "25 ÷ 4 = 6 remainder __", "1", "4 × 6 = 24, 25 − 24 = 1."],
        [3, "Remainders", "A boat holds 6 people. How many boats are needed for 27 people?", "5", "27 ÷ 6 = 4 r 3, so the extra 3 need one more boat: 5."],
        [2, "Fact families", "If 8 × 7 = 56, then 56 ÷ 8 = ?", "7", "Same fact family."],
        [3, "Word problems", "A pack has 5 kaya buns. How many buns are in 12 packs?", "60", "12 × 5 = 60."],
        [1, "Arrays", "3 rows of 5 is the same total as 5 rows of 3.", true, "Both make 15."],
        [3, "Word problems", "50 stickers are shared equally among 8 friends. How many are left over?", "2", "8 × 6 = 48, 50 − 48 = 2."],
        [2, "Times 10", "Which is 10 times bigger than 37?", ["370", "47", "3700", "307"], "37 × 10 = 370."],
        [3, "Missing numbers", "__ × 9 = 72", "8", "9 × 8 = 72."]
      ]
    },
    {
      id: "m12", unit: "mu2", title: "More fractions", emoji: "🥧",
      mission: "Find fractions of numbers, compare them and add simple fractions.",
      cards: [
        ["🍬", "Fraction of a number", "½ of 12: share 12 into 2 equal groups = 6. ¼ of 20 = 20 ÷ 4 = 5."],
        ["🔢", "Non-unit fractions", "¾ of 12: first find ¼ (12 ÷ 4 = 3), then take 3 of them: 3 × 3 = 9."],
        ["⚖️", "Comparing", "Same denominator? Compare the tops: 3/8 > 2/8. Same numerator? Bigger denominator is smaller: ⅓ > ⅕."],
        ["➕", "Adding fractions", "Same denominator: add the tops, keep the bottom: 2/5 + 1/5 = 3/5."],
        ["➖", "Subtracting fractions", "7/10 − 3/10 = 4/10. The bottom number stays the same."]
      ],
      qs: [
        [1, "Fraction of a number", "What is ½ of 18?", "9", "18 ÷ 2 = 9."],
        [2, "Fraction of a number", "What is ¼ of 20?", "5", "20 ÷ 4 = 5."],
        [2, "Fraction of a number", "What is ⅓ of 15?", "5", "15 ÷ 3 = 5."],
        [3, "Non-unit fractions", "What is ¾ of 12?", "9", "¼ of 12 = 3, so ¾ = 3 × 3 = 9."],
        [3, "Non-unit fractions", "What is 2/5 of 20?", "8", "⅕ of 20 = 4, so 2/5 = 8."],
        [2, "Comparing", "Which is bigger: 3/8 or 5/8?", ["5/8", "3/8", "They are equal"], "Same size pieces; 5 pieces > 3 pieces."],
        [2, "Comparing", "Which is bigger: ⅓ or ⅙?", ["⅓", "⅙", "They are equal"], "Thirds are bigger pieces than sixths."],
        [2, "Adding fractions", "2/5 + 1/5 = ?", ["3/5", "3/10", "2/5", "1/5"], "Add the tops, keep the bottom."],
        [2, "Subtracting fractions", "7/10 − 3/10 = ?", ["4/10", "4/0", "10/10", "3/10"], "7 − 3 = 4 tenths."],
        [3, "Adding fractions", "¼ + ¼ + ¼ + ¼ = ?", ["1 whole", "4/16", "1/16", "2/4"], "4 quarters make 1 whole."],
        [3, "Word problems", "Aisha had 24 marbles and gave ½ away. How many does she have left?", "12", "Half of 24 is 12, so 12 are left."],
        [1, "Comparing", "½ is bigger than ¼.", true, "Halves are bigger pieces than quarters."],
        [3, "Ordering", "Put in order, smallest first.", { order: ["1/8", "3/8", "5/8", "7/8"] }, "Same denominator: compare numerators."]
      ]
    },
    {
      id: "m13", unit: "mu3", title: "Measure: mass, capacity and temperature", emoji: "⚖️",
      mission: "Weigh, pour and read thermometers like a scientist.",
      cards: [
        ["⚖️", "Mass", "Mass is how heavy something is. 1000 grams (g) = 1 kilogram (kg). A bag of sugar is 1 kg."],
        ["🥛", "Capacity", "Capacity is how much a container holds. 1000 millilitres (ml) = 1 litre (l). A big bottle of water is 1.5 l."],
        ["🌡️", "Temperature", "Temperature is how hot or cold something is, measured in degrees Celsius (°C). Water freezes at 0 °C and boils at 100 °C."],
        ["📏", "Reading scales", "Find what each small mark is worth: if 0 to 100 has 10 marks, each mark is 10."],
        ["🇸🇬", "Singapore weather", "Singapore is usually 25–33 °C all year: hot and humid!"]
      ],
      qs: [
        [1, "Mass", "How many grams are in 1 kilogram?", "1000", "1 kg = 1000 g."],
        [1, "Capacity", "How many millilitres are in 1 litre?", "1000", "1 l = 1000 ml."],
        [2, "Mass", "Which unit would you use to weigh a strawberry?", ["Grams", "Kilograms", "Litres", "Metres"], "A strawberry is light: a few grams."],
        [2, "Capacity", "Which holds about 250 ml?", ["A cup", "A bathtub", "A swimming pool", "A spoon"], "A cup holds about a quarter of a litre."],
        [2, "Temperature", "Water freezes at…", ["0 °C", "100 °C", "37 °C", "10 °C"], "Ice forms at 0 °C."],
        [2, "Temperature", "A healthy body temperature is about…", ["37 °C", "0 °C", "100 °C", "60 °C"], "Normal body temperature is about 37 °C."],
        [2, "Mass", "2 kg 500 g = __ g", "2500", "2000 g + 500 g."],
        [3, "Capacity", "A jug has 1 litre of juice. 4 cups of 200 ml are poured. How many ml are left?", "200", "4 × 200 = 800; 1000 − 800 = 200 ml."],
        [3, "Reading scales", "A scale goes 0, 100, 200… with 4 small marks between each 100 (making 5 spaces). Each space is worth…", "20", "100 ÷ 5 = 20."],
        [2, "Temperature", "In the morning it was 26 °C. By afternoon it was 32 °C. How many degrees warmer?", "6", "32 − 26 = 6 °C."],
        [1, "Mass", "A kilogram of feathers has the same mass as a kilogram of rice.", true, "1 kg is 1 kg! The feathers just take up more space."],
        [3, "Mass", "Three apples weigh 150 g each. Total mass in g?", "450", "3 × 150 = 450 g."],
        [2, "Temperature", "Which is the best temperature for an ice-cream freezer?", ["−18 °C", "30 °C", "100 °C", "37 °C"], "Freezers are well below 0 °C."]
      ]
    },
    {
      id: "m14", unit: "mu3", title: "Time (2): timetables", emoji: "🚌",
      mission: "Read timetables and work out how long journeys take.",
      cards: [
        ["🕐", "Durations", "Count on from the start time to the end time. Jump to the next hour first, then add the rest."],
        ["🚌", "Timetables", "A timetable lists times, like bus departures. Read across a row for one journey, down a column for one stop."],
        ["📆", "Calendars", "Use a calendar to find dates and count days or weeks between events."],
        ["⏲️", "Minutes and hours", "90 minutes = 1 hour 30 minutes. 1¼ hours = 75 minutes."],
        ["🗓️", "Days in months", "30 days: April, June, September, November. 31: the rest except February (28 or 29)."]
      ],
      qs: [
        [2, "Durations", "From 9:40 a.m. to 10:15 a.m. is how many minutes?", "35", "9:40 → 10:00 = 20, then 15 more = 35."],
        [2, "Minutes and hours", "90 minutes is the same as…", ["1 hour 30 minutes", "1 hour 90 minutes", "9 hours", "1 hour 10 minutes"], "60 + 30 = 90."],
        [2, "Minutes and hours", "How many minutes are in 2 hours?", "120", "2 × 60 = 120."],
        [3, "Timetables", "Bus 174 leaves at 8:05, 8:20, 8:35… How often does it come?", ["Every 15 minutes", "Every 5 minutes", "Every hour", "Every 20 minutes"], "8:05 → 8:20 is 15 minutes."],
        [3, "Timetables", "A bus leaves at 3:50 p.m. and arrives at 4:25 p.m. How many minutes is the journey?", "35", "3:50 → 4:00 = 10, then 25 more = 35."],
        [2, "Days in months", "How many days are in June?", "30", "30 days has September, April, June and November."],
        [2, "Calendars", "Today is Monday 3 March. What day is 10 March?", ["Monday", "Tuesday", "Sunday", "Friday"], "7 days later is the same weekday."],
        [3, "Durations", "Swimming starts at 4:30 p.m. and lasts 1 hour 15 minutes. When does it finish?", ["5:45 p.m.", "5:30 p.m.", "6:15 p.m.", "5:15 p.m."], "4:30 + 1 h = 5:30, + 15 min = 5:45."],
        [1, "Days in months", "December has 31 days.", true, "Only April, June, September and November have 30; February has 28 or 29."],
        [3, "Calendars", "How many days in 3 weeks?", "21", "3 × 7 = 21."],
        [2, "Durations", "A cartoon is 25 minutes long. You watch 2 episodes. How many minutes is that?", "50", "25 + 25 = 50."],
        [3, "Timetables", "Train A leaves at 10:10 and takes 40 minutes. Train B leaves at 10:20 and takes 25 minutes. Which arrives first?", ["Train B", "Train A", "Same time"], "A arrives 10:50; B arrives 10:45."]
      ]
    },
    {
      id: "m15", unit: "mu3", title: "Angles and movement", emoji: "🧭",
      mission: "Turn, find right angles and give directions.",
      cards: [
        ["📐", "Right angles", "A right angle is a quarter turn, like the corner of a book. It is shown with a small square."],
        ["🔄", "Turns", "Quarter turn = 1 right angle. Half turn = 2 right angles. Three-quarter turn = 3. Full turn = 4."],
        ["🕐", "Clockwise", "Clockwise turns go the same way as clock hands. Anticlockwise goes the other way."],
        ["🧭", "Compass directions", "North, East, South, West: 'Never Eat Soggy Weetbix' (going clockwise). Then NE, SE, SW, NW between them."],
        ["🗺️", "Moving on a grid", "Give directions with steps and turns: '3 squares forward, quarter turn right, 2 squares forward'."]
      ],
      qs: [
        [1, "Right angles", "A right angle is a…", ["Quarter turn", "Half turn", "Full turn", "Three-quarter turn"], "4 right angles make a full turn."],
        [2, "Turns", "How many right angles are in a half turn?", "2", "2 quarter turns = 1 half turn."],
        [2, "Turns", "How many right angles in a full turn?", "4", "4 quarter turns = a full circle."],
        [2, "Compass directions", "Facing North, you make a quarter turn clockwise. Which way do you face now?", ["East", "West", "South", "North"], "N → E is a quarter turn clockwise."],
        [2, "Compass directions", "Facing East, you make a half turn. Which way do you face?", ["West", "North", "South", "East"], "A half turn faces the opposite direction."],
        [3, "Compass directions", "Facing South, you make a quarter turn anticlockwise. Which way do you face?", ["East", "West", "North", "South"], "Anticlockwise from South goes to East."],
        [2, "Right angles", "Which has a right angle?", ["The corner of a book", "The tip of a pizza slice", "A circle", "A curved banana"], "Book corners are square corners."],
        [1, "Clockwise", "Clockwise means turning the same way as clock hands.", true, "12 → 3 → 6 → 9."],
        [3, "Compass directions", "Which direction is exactly between North and East?", ["North-east", "South-east", "North-west", "South-west"], "NE lies halfway between N and E."],
        [3, "Clock turns", "The minute hand moves from 12 to 6. What turn is that?", ["Half turn", "Quarter turn", "Full turn", "Three-quarter turn"], "12 to 6 is halfway round."],
        [2, "Angles", "An angle smaller than a right angle is called…", ["Acute", "Obtuse", "Straight", "Round"], "Acute angles are less than a right angle."],
        [3, "Moving on a grid", "Start at (2,1) facing up. Move 3 squares up. Where are you?", ["(2,4)", "(5,1)", "(2,3)", "(3,4)"], "Moving up changes the second number: 1 + 3 = 4."]
      ]
    },
    {
      id: "m16", unit: "mu3", title: "Chance", emoji: "🎲",
      mission: "Use the language of chance: certain, likely, unlikely, impossible.",
      cards: [
        ["🎲", "Chance words", "Impossible – unlikely – even chance – likely – certain. Chance is how likely something is to happen."],
        ["☀️", "Certain", "Certain means it will definitely happen: the Sun will rise tomorrow."],
        ["🐘", "Impossible", "Impossible means it can never happen: rolling a 7 on a normal 1–6 dice."],
        ["🪙", "Even chance", "Tossing a coin gives an even chance of heads or tails (1 out of 2)."],
        ["🔁", "Experiments", "Do an experiment lots of times and record the results in a tally chart to see what is likely."]
      ],
      qs: [
        [1, "Chance words", "Rolling a 7 on a normal 1–6 dice is…", ["Impossible", "Certain", "Likely", "Even chance"], "There is no 7 on the dice."],
        [1, "Certain", "Tomorrow will come after today. This is…", ["Certain", "Impossible", "Unlikely", "Even chance"], "That always happens."],
        [2, "Even chance", "Tossing a coin and getting heads is…", ["Even chance", "Certain", "Impossible", "Very unlikely"], "Heads or tails: 1 out of 2."],
        [2, "Chance words", "It will rain at least once in Singapore next month. This is…", ["Likely", "Impossible", "Unlikely", "Certain to never happen"], "Singapore has rain in most months."],
        [2, "Chance words", "A bag has 9 red balls and 1 blue ball. Picking red without looking is…", ["Likely", "Unlikely", "Impossible", "Even chance"], "There are many more reds."],
        [3, "Chance words", "Same bag (9 red, 1 blue). Picking blue is…", ["Unlikely", "Likely", "Certain", "Impossible"], "Only 1 out of 10 is blue."],
        [3, "Chance words", "A bag has only green cubes. Picking a green cube is…", ["Certain", "Even chance", "Unlikely", "Impossible"], "Every cube is green."],
        [2, "Spinners", "A spinner has 4 equal parts: 2 red, 2 yellow. Landing on red is…", ["Even chance", "Certain", "Impossible", "Very likely"], "Half red, half yellow."],
        [1, "Chance words", "Snow falling in Singapore tomorrow is very unlikely.", true, "Singapore is hot all year round."],
        [3, "Experiments", "A dice is rolled 60 times. About how many times might you expect a 6?", ["About 10", "About 60", "About 1", "About 30"], "6 is 1 of 6 numbers: 60 ÷ 6 = 10."],
        [2, "Chance words", "Put in order from least likely to most likely.", { order: ["Impossible", "Unlikely", "Even chance", "Likely", "Certain"] }, "That's the chance scale."]
      ]
    },
    {
      id: "m17", unit: "mu3", title: "Pattern and symmetry", emoji: "🦋",
      mission: "Find lines of symmetry and continue patterns.",
      cards: [
        ["🦋", "Line of symmetry", "A shape is symmetrical if one half is a mirror image of the other. The fold line is the line of symmetry."],
        ["🔢", "How many lines?", "A square has 4 lines of symmetry, a rectangle 2, an equilateral triangle 3, a circle has infinitely many!"],
        ["🔁", "Repeating patterns", "A repeating pattern repeats a unit: 🔴🔵🔵 🔴🔵🔵…"],
        ["📈", "Number patterns", "Find the rule: 4, 8, 12, 16… (add 4). 50, 45, 40… (subtract 5)."],
        ["🔤", "Symmetry around us", "Letters like A, H, M, T have a vertical line of symmetry. Many flags and butterflies are symmetrical."]
      ],
      qs: [
        [1, "How many lines?", "How many lines of symmetry does a square have?", "4", "Two straight through the middle and two diagonals."],
        [2, "How many lines?", "How many lines of symmetry does a rectangle (not a square) have?", "2", "Across and down the middle; diagonals don't work."],
        [2, "How many lines?", "How many lines of symmetry does an equilateral triangle have?", "3", "One from each corner to the middle of the opposite side."],
        [2, "Symmetry around us", "Which letter has a vertical line of symmetry?", ["A", "F", "R", "G"], "A's left and right halves match."],
        [2, "Number patterns", "What comes next? 4, 8, 12, 16, __", "20", "The rule is add 4."],
        [2, "Number patterns", "What comes next? 50, 45, 40, 35, __", "30", "The rule is subtract 5."],
        [3, "Number patterns", "What comes next? 3, 6, 12, 24, __", "48", "The rule is double."],
        [3, "Repeating patterns", "Pattern: 🔴🔵🔵🔴🔵🔵… What is the 9th shape?", ["🔵", "🔴"], "The unit is 3 long. 9th = 3rd in the unit = 🔵."],
        [1, "Line of symmetry", "A butterfly's wings are usually symmetrical.", true, "Each wing is a mirror image of the other."],
        [3, "Number patterns", "Find the missing number: 125, 150, __, 200", "175", "The rule is add 25."],
        [2, "Line of symmetry", "If you fold a shape along its line of symmetry, the two halves…", ["Match exactly", "Are different colours", "Make a circle", "Disappear"], "Mirror halves fit on top of each other."],
        [3, "Symmetry around us", "Which word has a horizontal line of symmetry through every letter?", ["BOX", "CAT", "DOG", "SUN"], "B, O and X are symmetrical top-to-bottom."]
      ]
    }
  ]
};
