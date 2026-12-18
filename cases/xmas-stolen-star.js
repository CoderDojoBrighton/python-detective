// CHRISTMAS SPECIAL: The Stolen Star (only shown in December, or in teacher mode)
// Reading files, filtering lines with .lower(), checking a list with "not in", and an acrostic.
(() => {
const HOME = '/home/detective';
const WORK = `${HOME}/workshop`;

// The elves on duty this week (the rota)
const ROTA = ['Elf Tinsel', 'Elf Sprout', 'Elf Jingle', 'Elf Holly', 'Elf Pudding', 'Elf Sparkle',
              'Elf Bauble', 'Elf Cracker', 'Elf Snowdrop', 'Elf Mince'];
const THIEF = 'Elf Pica';
const STAR_TIME = '23:47';

// The workshop sign-out sheet: time, who, what they took
const SIGN_OUT = [
    ['08:05', 'Elf Tinsel', '40 candy canes'],
    ['08:30', 'Elf Sprout', '1 jar of mustard (for the sandwiches)'],
    ['09:12', 'Elf Jingle', '200 jingle bells'],
    ['10:44', 'Elf Holly', '12 rolls of wrapping paper'],
    ['11:20', 'Elf Tinsel', '25 candy canes'],
    ['12:03', 'Elf Pudding', '3 Christmas puddings'],
    ['13:37', 'Elf Sparkle', '6 boxes of glitter'],
    ['14:15', 'Elf Bauble', '80 baubles (red and gold)'],
    ['15:50', 'Elf Cracker', '144 crackers'],
    ['16:22', 'Elf Snowdrop', '35 candy canes'],
    ['17:05', 'Elf Mince', '60 mince pies'],
    ['17:40', 'Elf Holly', '1 star-shaped cookie cutter'],
    ['18:10', 'Elf Jingle', '2 sleigh bells'],
    [STAR_TIME, THIEF, 'The Golden STAR (for polishing)'],
    ['23:52', THIEF, '1 bag of tinsel']
];
const line = ([t, who, what]) => `${t}  ${who.padEnd(13)} took: ${what}`;
const SHEET = SIGN_OUT.map(line);
const STAR_LINE = line(SIGN_OUT.find(r => r[1] === THIEF));
const CANES = SIGN_OUT.filter(r => r[2].includes('candy canes')).reduce((s, r) => s + parseInt(r[2]), 0);   // 100

// The Christmas card the thief dropped. The first letters spell the hiding place.
const CARD = [
    'Carols are lovely, but shiny things sing louder.',
    'Look how the star glitters in the moonlight!',
    'Oh, those silly elves never noticed me.',
    'Christmas lights are switched on tomorrow...',
    'Keep looking, detective. You won\'t find it.',
    'Tinsel, baubles, bells: I take them ALL.',
    'Over the rooftops I flew with my prize,',
    'Wings flapping, star sparkling,',
    'Every bit of it MINE.',
    'Ready? Catch me if you can!   - P.'
];
const PLACE = CARD.map(l => l[0]).join('');      // CLOCKTOWER

CASES.push({
    id: 'stolen-star',
    title: 'The Stolen Star',
    icon: '🎄',
    difficulty: 'easy',
    xp: 150,
    hintCost: 0,
    months: [12],                                  // only on the case board in December
    summary: 'Christmas special! The golden star for Brighton\'s giant Christmas tree has vanished from the elves\' workshop, the night before the lights are switched on. Something shiny-loving has been here...',
    skills: ['open()', 'for loops', '.lower()', 'not in', 'string indexes'],
    home: HOME,
    intro: [
        '\x1b[1mHo ho... oh no!\x1b[0m The \x1b[93mGolden Star\x1b[0m for Brighton\'s giant Christmas tree has gone.',
        'Tomorrow night the whole town comes to watch the lights switch on, and there\'s nothing to put on top.',
        'The elves are in a flap. Someone who loves shiny things has been in the workshop...'
    ],
    starter: [
        '# Christmas special: The Stolen Star',
        '# open() opens a file so Python can read what is inside.',
        '# Type the grey code below to read your case file.',
        '',
        ''
    ].join('\n'),
    files: {
        [`${HOME}/case_file.txt`]: [
            '==================== CASE FILE #1225 ====================',
            ' TO:      Detective',
            ' FROM:    Head Elf Noelle, Brighton Christmas Workshop',
            ' SUBJECT: THE STAR IS GONE!!!',
            '',
            ' Last night the Golden Star was in the workshop,',
            ' ready for the big switch-on. This morning: gone!',
            '',
            ' Everything we use is written on the sign-out sheet,',
            ' and the elves on duty are on the rota. Both are in',
            ' the workshop folder.',
            '',
            ' We also found a Christmas card under the workbench.',
            ' None of us wrote it.',
            '',
            ' Please find out:',
            '   1. Who signed out the star, and when',
            '   2. Whether they are a real elf',
            '   3. Where the star is now',
            '',
            ' - Noelle',
            '=========================================================='
        ].join('\n'),
        [`${WORK}/sign_out.txt`]: SHEET.join('\n') + '\n',
        [`${WORK}/elf_rota.txt`]: ROTA.join('\n') + '\n',
        [`${WORK}/card.txt`]: CARD.join('\n') + '\n',
        [`${WORK}/shopping_list.txt`]: 'More glitter\nMore tea for the elves\nA lock for the workshop door (!!!)\n'
    },

    // "What does each line do?" for lines the general explanations don't cover well
    explain: {
        'print(os.listdir("workshop"))': 'Gets a list of the names of everything inside the <code>workshop</code> folder, and shows it.',
        'rota = file.read().splitlines()': 'Reads the whole rota, then <code>.splitlines()</code> chops it up into a <b>list</b> with one line in each item. Each line is one elf\'s name, so <code>rota</code> is a list of the elves on duty.',
        'name = line[7:20].strip()': 'Cuts out characters 7 to 19 of the line, which is where the elf\'s name sits on the sign-out sheet, and <code>.strip()</code> removes the spaces around it. The name is kept in a variable called <code>name</code>.',
        'secret = secret + line[0]': 'Takes the first letter of this line (<code>line[0]</code>, because Python counts from 0) and adds it to the end of <code>secret</code>. Each time round the loop, <code>secret</code> gets one letter longer.',
        'total = total + int(line.split("took: ")[1].split()[0])': 'Splits the line at <code>"took: "</code> and keeps the part after it, like <code>"40 candy canes"</code>. <code>.split()[0]</code> keeps its first word, <code>"40"</code>, and <code>int()</code> turns that text into a number so it can be added to <code>total</code>.',
        'file.write(line + "\\n")': 'Writes this line of the card into the file. <code>"\\n"</code> is a "new line" character, so each line of the card goes on a line of its own.',
        'print("".join(line[0] for line in card))': 'Takes the first letter of every line in <code>card</code> and joins them together with nothing in between, then shows the secret word.'
    },

    missions: [
        {
            id: 'brief', title: 'Read your case file',
            story: 'Head Elf Noelle has left you a case file called <code>case_file.txt</code>. <code>with open("case_file.txt") as file:</code> opens it and calls it <code>file</code>, and <code>file.read()</code> reads everything inside.',
            task: 'Type the three lines below into your code, then press <kbd>▶ Run</kbd>. They open <code>case_file.txt</code> and print what it says.<br><br>Watch the spaces: only the middle line has 4 spaces in front.',
            tools: ['open', 'print'],
            hints: [
                'The file name goes in quotes inside <code>open()</code>, and the <code>with</code> line ends with a colon.',
                'Lines inside the <code>with</code> need 4 spaces in front. The <code>print</code> goes after, with no spaces.'
            ],
            typeIt: 'with open("case_file.txt") as file:\n    text = file.read()\nprint(text)',
            learn: '<code>open()</code> opens a file and <code>f.read()</code> reads all of it as one string. <code>with</code> closes the file again for you.',
            done: e => printed(e, 'THE STAR IS GONE')
        },
        {
            id: 'look', title: 'Search the workshop',
            story: 'Noelle says the clues are in the <code>workshop</code> folder. Let\'s see what\'s in there.<br><br><code>import os</code> gives you Python\'s tools for files and folders, and <code>os.listdir()</code> lists what\'s inside a folder.',
            task: 'Type the two lines below at the bottom of your code, then press <kbd>▶ Run</kbd>. They list the files in the <code>workshop</code> folder.',
            tools: ['os'],
            hints: ['The folder name goes in quotes inside <code>os.listdir()</code>, and the whole thing goes inside <code>print()</code>.'],
            typeIt: 'import os\nprint(os.listdir("workshop"))',
            learn: '<code>os.listdir()</code> lists what\'s inside a folder. It\'s Python\'s version of looking around a room.',
            done: e => listed(e, WORK)
        },
        {
            id: 'star', title: 'Who took the star?',
            story: 'The sign-out sheet is long, and most of it is candy canes and crackers. We only want the lines about the <b>star</b>. But careful: elves write in CAPITALS when they\'re excited!',
            task: 'Type the lines below at the bottom of your code, then press <kbd>▶ Run</kbd>. They read <code>workshop/sign_out.txt</code> and print only the lines with <b>star</b> in them, in capitals or not.<br><br>Each line inside goes 4 more spaces in than the one above it.',
            tools: ['for', 'in', 'strings'],
            hints: [
                '<code>for line in file:</code> goes through the file one line at a time.',
                '<code>"star" in line</code> would only find lower-case "star". <code>line.lower()</code> makes the line lower-case first, so "STAR" matches too.',
                '<code>print(line.strip())</code> prints each matching line without an extra blank line.'
            ],
            typeIt: 'with open("workshop/sign_out.txt") as file:\n    for line in file:\n        if "star" in line.lower():\n            print(line.strip())',
            learn: '<code>.lower()</code> makes a copy of the text in small letters, so "STAR", "Star" and "star" all match. Did you spot that <code>in</code> also found "star" hiding <i>inside</i> another word? Searching for text finds it anywhere!',
            clue: 'One line is about the Golden Star. Who took it, and when?',
            evidence: ['who', 'time'],
            done: e => printed(e, STAR_LINE) && !e.stdout.includes('candy canes')
        },
        {
            id: 'rota', title: 'Is that a real elf?',
            story: 'Noelle doesn\'t remember an elf with that name. The rota lists every elf on duty this week, one per line.',
            task: 'Type the lines below at the bottom of your code, then press <kbd>▶ Run</kbd>. They read the rota into a list of names, then go through the sign-out sheet and print the name of anyone who is <b>not</b> on the rota.',
            tools: ['lists', 'in', 'split'],
            hints: [
                '<code>file.read().splitlines()</code> turns a file into a list of lines, without the newlines.',
                'On the sign-out sheet the name is between the time and "took:". <code>line[7:20].strip()</code> cuts it out.',
                '<code>if name not in rota:</code> is True when the name isn\'t in the list.'
            ],
            typeIt: 'with open("workshop/elf_rota.txt") as file:\n    rota = file.read().splitlines()\nwith open("workshop/sign_out.txt") as file:\n    for line in file:\n        name = line[7:20].strip()\n        if name not in rota:\n            print(name)',
            learn: '<code>not in</code> checks that something is <b>missing</b> from a list. Fun fact: <i>Pica pica</i> is the scientific name for a <b>magpie</b>! 🐦',
            clue: 'Someone on the sign-out sheet isn\'t on the rota at all...',
            evidence: ['real'],
            done: e => uses(e, /elf_rota/, /not\s+in/) && printed(e, THIEF) && !e.stdout.includes('Elf Tinsel')
        },
        {
            id: 'card', title: 'The secret in the card',
            story: 'The thief dropped a Christmas card. It looks like a silly poem... but the Magpie loves hiding messages. Try reading the <b>first letter</b> of every line.',
            task: 'Type the lines below at the bottom of your code, then press <kbd>▶ Run</kbd>. They read <code>workshop/card.txt</code> and print the first letter of each line, all joined together.',
            tools: ['strings', 'join', 'for'],
            hints: [
                '<code>line[0]</code> is the first character of a line.',
                '<code>secret = ""</code> starts with an empty string, and <code>secret = secret + line[0]</code> adds each first letter on the end. The <code>print</code> has no spaces in front, so it runs once, after the loop.'
            ],
            typeIt: 'secret = ""\nwith open("workshop/card.txt") as file:\n    for line in file:\n        secret = secret + line[0]\nprint(secret)',
            learn: 'A message hidden in the first letters of each line is called an <b>acrostic</b>. <code>line[0]</code> picks the first character: counting starts at 0!',
            clue: 'The first letters spell out where the star is hidden.',
            evidence: ['where'],
            done: e => printed(e, PLACE) || printed(e, 'CLOCK TOWER')
        },
        {
            id: 'report', title: 'Save Christmas!', final: true,
            story: 'You know who, when and where. Time to tell Noelle so the elves can fetch the star before the switch-on!',
            task: 'Record any evidence you\'re still missing to close the case.',
            hints: ['Look back at your output: the star line, the names not on the rota, and the secret word.'],
            done: () => false
        }
    ],

    evidence: [
        { id: 'who', label: '1. Who signed out the Golden Star?', ph: 'e.g. Elf Jolly',
          check: v => v.includes('pica'),
          tip: 'Print the lines of the sign-out sheet that contain "star" (use .lower()). The name is after the time.',
          tips: { 'elf holly': 'Elf Holly took a star-shaped cookie cutter. Look for the Golden STAR!' } },
        { id: 'time', label: '2. What time was it taken? (HH:MM)', ph: 'e.g. 13:37',
          check: v => v.includes(STAR_TIME),
          tip: 'The time is at the start of the Golden Star line.' },
        { id: 'real', label: '3. Is that elf on the duty rota? (yes or no)', ph: 'yes or no',
          check: v => v.startsWith('n'),
          tip: 'Check whether the name is in the list from elf_rota.txt.' },
        { id: 'where', label: '4. Where is the star hidden now?', ph: 'a place',
          check: v => v.replace(/\s/g, '').includes('clocktower'),
          tip: 'Print the first letter of every line of card.txt, joined together.' },
        { id: 'canes', label: 'How many candy canes were signed out altogether?', ph: 'a number', bonus: true,
          check: v => Number(v) === CANES,
          tip: 'Add up the numbers on the "candy canes" lines. int(line.split("took: ")[1].split()[0]) pulls out the number.' }
    ],

    bonus: [
        { title: 'Candy cane count.', text: 'How many candy canes did the elves sign out altogether? That\'s a bonus answer!',
          code: 'total = 0\nwith open("workshop/sign_out.txt") as f:\n    for line in f:\n        if "candy canes" in line:\n            total = total + int(line.split("took: ")[1].split()[0])\nprint(total)' },
        { title: 'Busiest elf.', text: 'Which elf signed things out the most times? Count the names with a dictionary.' },
        { title: 'Write your own card.', text: 'Write a Christmas card to a friend whose first letters spell a secret word, and save it to a file.',
          code: 'card = ["Merry Christmas!", "Every elf says hi.", "Run to the tree!", "Ready for presents?", "Yum, mince pies!"]\nwith open("my_card.txt", "w") as file:\n    for line in card:\n        file.write(line + "\\n")\nprint("".join(line[0] for line in card))' }
    ]
});
})();
