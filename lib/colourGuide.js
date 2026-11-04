/**
 * Content for the home page's "Six colours" guide: one sample Leader per
 * colour plus a short description of how that colour tends to play.
 *
 * The Leaders are the newest single-colour Leaders in the card database
 * (OP-17, The World's Strongest Warriors). Image URLs are the same optcgapi.com images the rest of the
 * site uses. To swap a Leader, change its id/name/image here; the card
 * number is printed under each card on the Card Database page.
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
      id: "OP17-001",
      name: "Edward.Newgate",
      image: "https://optcgapi.com/media/static/Card_Images/OP17-001_95Y4V0x.jpg",
      note: "Once per turn when your opponent attacks, trash a card from your hand to give your Leader or a Character +4000 power for that battle.",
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
      id: "OP17-020",
      name: "Shanks",
      image: "https://optcgapi.com/media/static/Card_Images/OP17-020_C3FdLNk.jpg",
      note: "Once per turn, trash a card or rest a DON!! to stop one of your opponent's rested Characters becoming active in their next turn.",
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
      id: "OP17-039",
      name: "Rocks.D.Xebec",
      image: "https://optcgapi.com/media/static/Card_Images/OP17-039_pZKVdpd.jpg",
      note: "When attacking, trash a card to reveal your top card. If it's a Rocks Pirates card, draw 2 cards.",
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
      id: "OP17-058",
      name: "Kaido",
      image: "https://optcgapi.com/media/static/Card_Images/OP17-058_k1KlLgx.jpg",
      note: "Once per turn, when attacking or being attacked, return a DON!! to your DON!! deck to give an opponent's Character -2000 power.",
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
      id: "OP17-079",
      name: "Monkey.D.Luffy",
      image: "https://optcgapi.com/media/static/Card_Images/OP17-079_NMMHO3F.jpg",
      note: "All of your Characters with a cost of 12 or more gain Blocker.",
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
      id: "OP17-099",
      name: "Charlotte Linlin",
      image: "https://optcgapi.com/media/static/Card_Images/OP17-099_F2x3zrl.jpg",
      note: "When attacking, trash a card from your hand. Your opponent then picks: you trash another card to add your top deck card to your Life, or they trash a card from their hand.",
    },
    accent: {
      tab: "bg-yellow-400 text-neutral-900",
      ring: "ring-yellow-400",
      dot: "bg-yellow-400",
      chip: "bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-200",
    },
  },
];
