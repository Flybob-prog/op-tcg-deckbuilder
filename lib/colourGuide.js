/**
 * Content for the home page's "Six colours" guide: one sample Leader per
 * colour plus a short description of how that colour tends to play.
 *
 * The Leaders are the six Leaders from OP-18 (The Dominance of God), one
 * per colour. Only Green (Luffy) and Blue (Ms. All Sunday) are
 * single-colour; the other four are two-colour Leaders, each shown under
 * the colour whose style it plays most, with `colours` naming both so the
 * page says so. Image URLs are the same optcgapi.com images the rest of
 * the site uses. To swap a Leader, change its id/name/image here (drop
 * `colours` for a single-colour Leader); the card number is printed under
 * each card on the Card Database page.
 *
 * `accent` holds full Tailwind class strings (not built from parts) so
 * Tailwind can find them when it scans the source.
 */
export const COLOUR_GUIDE = [
  {
    colour: "Red",
    style: "Aggression and power",
    description:
      "Red plays fast and hits hard. It pumps the power of your Leader and Characters, has Rush Characters that can attack the turn they're played, and K.O.s your opponent's lower-power Characters. A great first colour: keep the pressure on and race their Life down.",
    traits: ["Power boosts", "Rush", "Power-based K.O."],
    leader: {
      id: "OP18-001",
      name: "Karoo",
      colours: "Red/Blue",
      image: "https://optcgapi.com/media/static/Card_Images/OP18-001_taPDnHb.jpg",
      note: "Your Characters with both the Animal and Alabasta types gain Rush and +1000 power. Once per turn, when one of your Alabasta Characters is K.O.'d, draw a card.",
    },
    accent: {
      tab: "bg-red-600 text-white",
      ring: "ring-red-600",
      dot: "bg-red-600",
      chip: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200",
    },
  },
  {
    colour: "Green",
    style: "Resting and ramping",
    description:
      "Green controls the board by resting your opponent's Characters, turning them sideways so they can be attacked and can't block, and by setting your own cards and DON!! active again so you can do more each turn. It often builds a wide board of Characters.",
    traits: ["Rest opponents", "Set DON!! active", "Wide boards"],
    leader: {
      id: "OP18-022",
      name: "Monkey.D.Luffy",
      image: "https://optcgapi.com/media/static/Card_Images/OP18-022_Xlfdzo3.jpg",
      note: "With 3 DON!! given to it, once per turn when attacking, you can set this Leader active again to attack once more. It then stays rested through your next Refresh Phase.",
    },
    accent: {
      tab: "bg-green-600 text-white",
      ring: "ring-green-600",
      dot: "bg-green-600",
      chip: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200",
    },
  },
  {
    colour: "Blue",
    style: "Card draw and control",
    description:
      "Blue is about card advantage. It draws cards, looks through the top of your deck to find what you need, and sends your opponent's Characters back to their hand or the bottom of their deck. A patient colour that wins the long game.",
    traits: ["Card draw", "Deck searching", "Bounce"],
    leader: {
      id: "OP18-041",
      name: "Ms. All Sunday",
      image: "https://optcgapi.com/media/static/Card_Images/OP18-041_ONrzoDM.jpg",
      note: "When one of your Baroque Works Characters with 3000 base power or more is K.O.'d, draw a card and your opponent trashes a card from their hand.",
    },
    accent: {
      tab: "bg-blue-600 text-white",
      ring: "ring-blue-600",
      dot: "bg-blue-600",
      chip: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
    },
  },
  {
    colour: "Purple",
    style: "DON!! manipulation",
    description:
      "Purple bends the DON!! rules. It adds extra DON!! to your field ahead of schedule, and many of its cards get stronger effects by returning DON!! to your DON!! deck. Expect big turns with high-cost Characters landing early.",
    traits: ["Extra DON!!", "Return DON!! for effects", "Big plays"],
    leader: {
      id: "OP18-021",
      name: "Franky",
      colours: "Green/Purple",
      image: "https://optcgapi.com/media/static/Card_Images/OP18-021.jpg",
      note: "Stage cards in your hand have a +3000 Counter. Once per turn, return a DON!! to your DON!! deck to play a Stage with a cost of 5 or less from your hand.",
    },
    accent: {
      tab: "bg-purple-600 text-white",
      ring: "ring-purple-600",
      dot: "bg-purple-600",
      chip: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200",
    },
  },
  {
    colour: "Black",
    style: "Cost-based removal and the trash",
    description:
      "Black is a control colour. It K.O.s Characters based on their cost, lowers costs to make those K.O.s easier, and treats the cards in your trash as a resource to draw on. Strong at clearing the way for a well-timed attack.",
    traits: ["Cost-based K.O.", "Cost reduction", "Trash recursion"],
    leader: {
      id: "OP18-060",
      name: "Saint Gunko",
      colours: "Purple/Black",
      image: "https://optcgapi.com/media/static/Card_Images/OP18-060.jpg",
      note: "Once per turn, when a Character is played from your trash, draw 2 cards and trash 1. Once per turn, trash a card to add an extra active DON!! if you have a Character with 8000 base power or more.",
    },
    accent: {
      tab: "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900",
      ring: "ring-neutral-900 dark:ring-neutral-100",
      dot: "bg-neutral-900 dark:bg-neutral-100",
      chip: "bg-neutral-200 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200",
    },
  },
  {
    colour: "Yellow",
    style: "Life and Triggers",
    description:
      "Yellow plays with Life cards. It adds cards to Life, looks at or rearranges them, and uses Trigger effects that fire when a Life card is revealed after taking damage. It can turn a losing position around in a single hit.",
    traits: ["Life control", "Trigger effects", "Comebacks"],
    leader: {
      id: "OP18-079",
      name: "Spandam",
      colours: "Black/Yellow",
      image: "https://optcgapi.com/media/static/Card_Images/OP18-079.jpg",
      note: "Rest 2 DON!! and this Leader and trash a CP card from your hand to add the top card of your deck to the top of your Life.",
    },
    accent: {
      tab: "bg-yellow-400 text-neutral-900",
      ring: "ring-yellow-400",
      dot: "bg-yellow-400",
      chip: "bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-200",
    },
  },
];
