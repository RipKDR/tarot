export interface TarotCard {
  id: number;
  name: string;
  arcana: 'major' | 'minor';
  suit?: 'wands' | 'cups' | 'swords' | 'pentacles';
  number?: number;
  keywords: {
    upright: string[];
    reversed: string[];
  };
  meaning: {
    upright: string;
    reversed: string;
  };
  element?: string;
  zodiac?: string;
  imageUrl: string;
}

export const tarotCards: TarotCard[] = [
  // MAJOR ARCANA
  {
    id: 0,
    name: "The Fool",
    arcana: "major",
    number: 0,
    keywords: {
      upright: ["New beginnings", "Innocence", "Spontaneity", "Free spirit"],
      reversed: ["Recklessness", "Fear of change", "Holding back"]
    },
    meaning: {
      upright: "Create a new beginning. Trust the universe and take a leap of faith into the unknown.",
      reversed: "You may be acting recklessly or ignoring potential risks. Or, you are afraid to make a move."
    },
    element: "Air",
    zodiac: "Uranus",
    imageUrl: "/cards/major_00_fool.jpg"
  },
  {
    id: 1,
    name: "The Magician",
    arcana: "major",
    number: 1,
    keywords: {
      upright: ["Manifestation", "Willpower", "Resourcefulness", "Power"],
      reversed: ["Manipulation", "Poor planning", "Untapped talents"]
    },
    meaning: {
      upright: "You have all the tools and resources you need to manifest your desires. Use your willpower.",
      reversed: "You may be missing the big picture or using your skills for selfish gain. Realign your intentions."
    },
    element: "Air",
    zodiac: "Mercury",
    imageUrl: "/cards/major_01_magician.jpg"
  },
  {
    id: 2,
    name: "The High Priestess",
    arcana: "major",
    number: 2,
    keywords: {
      upright: ["Intuition", "Sacred knowledge", "Divine Feminine", "Subconscious"],
      reversed: ["Secrets", "Disconnected from intuition", "Withdrawal"]
    },
    meaning: {
      upright: "Listen to your inner voice. Trust your intuition and explore your subconscious mind.",
      reversed: "You are ignoring your inner guidance. Take time for reflection and meditation."
    },
    element: "Water",
    zodiac: "Moon",
    imageUrl: "/cards/major_02_high_priestess.jpg"
  },
  {
    id: 3,
    name: "The Empress",
    arcana: "major",
    number: 3,
    keywords: {
      upright: ["Fertility", "Femininity", "Beauty", "Nature", "Abundance"],
      reversed: ["Creative block", "Dependence", "Emptiness"]
    },
    meaning: {
      upright: "Embrace your femininity and creativity. Nurture yourself and those around you.",
      reversed: "You may be feeling smothered or lacking in self-care. Connect with nature."
    },
    element: "Earth",
    zodiac: "Venus",
    imageUrl: "/cards/major_03_empress.jpg"
  },
  {
    id: 4,
    name: "The Emperor",
    arcana: "major",
    number: 4,
    keywords: {
      upright: ["Authority", "Structure", "Control", "Fatherhood"],
      reversed: ["Tyranny", "Rigidity", "Coldness"]
    },
    meaning: {
      upright: "Take charge of your life. Establish structure and boundaries.",
      reversed: "You may be overly controlling or rigid. Loosen your grip and allow for flexibility."
    },
    element: "Fire",
    zodiac: "Aries",
    imageUrl: "/cards/major_04_emperor.jpg"
  },
  {
    id: 5,
    name: "The Hierophant",
    arcana: "major",
    number: 5,
    keywords: {
      upright: ["Spiritual wisdom", "Religious beliefs", "Conformity", "Tradition"],
      reversed: ["Personal beliefs", "Freedom", "Challenging the status quo"]
    },
    meaning: {
      upright: "Seek guidance from a mentor or spiritual teacher. Follow established traditions.",
      reversed: "Question authority and find your own spiritual path. Break free from restrictive dogma."
    },
    element: "Earth",
    zodiac: "Taurus",
    imageUrl: "/cards/major_05_hierophant.jpg"
  },
  {
    id: 6,
    name: "The Lovers",
    arcana: "major",
    number: 6,
    keywords: {
      upright: ["Love", "Harmony", "Relationships", "Values alignment", "Choices"],
      reversed: ["Self-love", "Disharmony", "Imbalance", "Misalignment"]
    },
    meaning: {
      upright: "A significant relationship or choice is present. Follow your heart and align with your values.",
      reversed: "There may be conflict or imbalance in a relationship. Reflect on your personal values."
    },
    element: "Air",
    zodiac: "Gemini",
    imageUrl: "/cards/major_06_lovers.jpg"
  },
  {
    id: 7,
    name: "The Chariot",
    arcana: "major",
    number: 7,
    keywords: {
      upright: ["Control", "Willpower", "Success", "Action", "Determination"],
      reversed: ["Self-discipline", "Opposition", "Lack of direction"]
    },
    meaning: {
      upright: "Move forward with determination and focus. You can overcome any obstacle.",
      reversed: "You may be feeling out of control or lacking direction. Reassess your goals."
    },
    element: "Water",
    zodiac: "Cancer",
    imageUrl: "/cards/major_07_chariot.jpg"
  },
  {
    id: 8,
    name: "Strength",
    arcana: "major",
    number: 8,
    keywords: {
      upright: ["Strength", "Courage", "Persuasion", "Influence", "Compassion"],
      reversed: ["Inner strength", "Self-doubt", "Low energy", "Raw emotion"]
    },
    meaning: {
      upright: "Have courage and compassion. You have the inner strength to endure difficult times.",
      reversed: "You may be feeling weak or insecure. Tap into your inner resilience."
    },
    element: "Fire",
    zodiac: "Leo",
    imageUrl: "/cards/major_08_strength.jpg"
  },
  {
    id: 9,
    name: "The Hermit",
    arcana: "major",
    number: 9,
    keywords: {
      upright: ["Soul-searching", "Introspection", "Being alone", "Inner guidance"],
      reversed: ["Isolation", "Loneliness", "Withdrawal"]
    },
    meaning: {
      upright: "Take time for solitude and improved self-awareness. Look within for answers.",
      reversed: "You may be isolating yourself too much. Reach out to others for connection."
    },
    element: "Earth",
    zodiac: "Virgo",
    imageUrl: "/cards/major_09_hermit.jpg"
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    arcana: "major",
    number: 10,
    keywords: {
      upright: ["Good luck", "Karma", "Life cycles", "Destiny", "A turning point"],
      reversed: ["Bad luck", "Resistance to change", "Breaking cycles"]
    },
    meaning: {
      upright: "Change is inevitable. Go with the flow and trust in the cycles of life.",
      reversed: "You may be resisting change or feeling like a victim of circumstance. Take responsibility."
    },
    element: "Fire",
    zodiac: "Jupiter",
    imageUrl: "/cards/major_10_wheel.jpg"
  },
  {
    id: 11,
    name: "Justice",
    arcana: "major",
    number: 11,
    keywords: {
      upright: ["Justice", "Fairness", "Truth", "Cause and effect", "Law"],
      reversed: ["Unfairness", "Dishonesty", "Unaccountability"]
    },
    meaning: {
      upright: "Seek truth and fairness. Your actions have consequences.",
      reversed: "You may be acting unfairly or avoiding accountability. Be honest with yourself."
    },
    element: "Air",
    zodiac: "Libra",
    imageUrl: "/cards/major_11_justice.jpg"
  },
  {
    id: 12,
    name: "The Hanged Man",
    arcana: "major",
    number: 12,
    keywords: {
      upright: ["Pause", "Surrender", "Letting go", "New perspectives"],
      reversed: ["Delays", "Resistance", "Stalling"]
    },
    meaning: {
      upright: "Pause and look at things from a different perspective. Surrender to the present moment.",
      reversed: "You may be resisting a necessary sacrifice or stalling on a decision."
    },
    element: "Water",
    zodiac: "Neptune",
    imageUrl: "/cards/major_12_hanged_man.jpg"
  },
  {
    id: 13,
    name: "Death",
    arcana: "major",
    number: 13,
    keywords: {
      upright: ["Endings", "Change", "Transformation", "Transition"],
      reversed: ["Resistance to change", "Personal transformation", "Inner purging"]
    },
    meaning: {
      upright: "Embrace change and transformation. Something must end for something new to begin.",
      reversed: "You may be resisting a necessary ending. Let go of what no longer serves you."
    },
    element: "Water",
    zodiac: "Scorpio",
    imageUrl: "/cards/major_13_death.jpg"
  },
  {
    id: 14,
    name: "Temperance",
    arcana: "major",
    number: 14,
    keywords: {
      upright: ["Balance", "Moderation", "Patience", "Purpose"],
      reversed: ["Imbalance", "Excess", "Self-healing", "Re-alignment"]
    },
    meaning: {
      upright: "Find balance and moderation in all things. Practice patience and adaptability.",
      reversed: "You may be out of balance or indulging in excess. Restore harmony in your life."
    },
    element: "Fire",
    zodiac: "Sagittarius",
    imageUrl: "/cards/major_14_temperance.jpg"
  },
  {
    id: 15,
    name: "The Devil",
    arcana: "major",
    number: 15,
    keywords: {
      upright: ["Shadow self", "Attachment", "Addiction", "Restriction", "Sexuality"],
      reversed: ["Releasing limiting beliefs", "Exploring dark thoughts", "Detachment"]
    },
    meaning: {
      upright: "You may be feeling trapped by your own addictions or attachments. Break free from chains.",
      reversed: "You are releasing limiting beliefs and breaking free from negative patterns."
    },
    element: "Earth",
    zodiac: "Capricorn",
    imageUrl: "/cards/major_15_devil.jpg"
  },
  {
    id: 16,
    name: "The Tower",
    arcana: "major",
    number: 16,
    keywords: {
      upright: ["Sudden change", "Upheaval", "Chaos", "Revelation", "Awakening"],
      reversed: ["Personal transformation", "Fear of change", "Averting disaster"]
    },
    meaning: {
      upright: "Expect the unexpected. Chaos and upheaval may lead to a necessary awakening.",
      reversed: "You may be delaying the inevitable or fearing change. embrace the shake-up."
    },
    element: "Fire",
    zodiac: "Mars",
    imageUrl: "/cards/major_16_tower.jpg"
  },
  {
    id: 17,
    name: "The Star",
    arcana: "major",
    number: 17,
    keywords: {
      upright: ["Hope", "Faith", "Purpose", "Renewal", "Spirituality"],
      reversed: ["Lack of faith", "Despair", "Self-trust", "Disconnection"]
    },
    meaning: {
      upright: "Have hope and faith. You are being guided by the universe toward a brighter future.",
      reversed: "You may be feeling hopeless or disconnected. Reconnect with your spiritual practice."
    },
    element: "Air",
    zodiac: "Aquarius",
    imageUrl: "/cards/major_17_star.jpg"
  },
  {
    id: 18,
    name: "The Moon",
    arcana: "major",
    number: 18,
    keywords: {
      upright: ["Illusion", "Fear", "Anxiety", "Subconscious", "Intuition"],
      reversed: ["Release of fear", "Repressed emotion", "Inner confusion"]
    },
    meaning: {
      upright: "Things may not be as they seem. Trust your intuition and face your fears.",
      reversed: "You are releasing fear and confusion. Clarity is returning to you."
    },
    element: "Water",
    zodiac: "Pisces",
    imageUrl: "/cards/major_18_moon.jpg"
  },
  {
    id: 19,
    name: "The Sun",
    arcana: "major",
    number: 19,
    keywords: {
      upright: ["Positivity", "Fun", "Warmth", "Success", "Vitality"],
      reversed: ["Inner child", "Feeling down", "Overly optimistic"]
    },
    meaning: {
      upright: "Joy and success are yours. Radiate positivity and embrace the warmth of life.",
      reversed: "You may be feeling down or struggling to find the positive. Connect with your inner child."
    },
    element: "Fire",
    zodiac: "Sun",
    imageUrl: "/cards/major_19_sun.jpg"
  },
  {
    id: 20,
    name: "Judgement",
    arcana: "major",
    number: 20,
    keywords: {
      upright: ["Judgement", "Rebirth", "Inner calling", "Absolution"],
      reversed: ["Self-doubt", "Inner critic", "Ignoring the call"]
    },
    meaning: {
      upright: "You are being called to rise up and embrace your true purpose. Forgive yourself and others.",
      reversed: "You may be judging yourself too harshly or ignoring a call to action. Practice self-compassion."
    },
    element: "Fire",
    zodiac: "Pluto",
    imageUrl: "/cards/major_20_judgement.jpg"
  },
  {
    id: 21,
    name: "The World",
    arcana: "major",
    number: 21,
    keywords: {
      upright: ["Completion", "Integration", "Accomplishment", "Travel"],
      reversed: ["Seeking closure", "Shortcuts", "Delays"]
    },
    meaning: {
      upright: "You have reached a major milestone. Celebrate your achievements and prepare for a new cycle.",
      reversed: "You may be seeking closure or taking shortcuts. Finish what you started properly."
    },
    element: "Earth",
    zodiac: "Saturn",
    imageUrl: "/cards/major_21_world.jpg"
  },
  
  // MINOR ARCANA - WANDS
  {
    id: 22,
    name: "Ace of Wands",
    arcana: "minor",
    suit: "wands",
    number: 1,
    keywords: {
      upright: ["Inspiration", "New opportunities", "Growth", "Potential"],
      reversed: ["Emerging idea", "Lack of direction", "Distractions"]
    },
    meaning: {
      upright: "A new spark of inspiration. Seize the opportunity and let your creativity flow.",
      reversed: "You may have a new idea but lack direction. Focus your energy."
    },
    imageUrl: "/cards/wands_01.jpg"
  },
  {
    id: 23,
    name: "Two of Wands",
    arcana: "minor",
    suit: "wands",
    number: 2,
    keywords: {
      upright: ["Future planning", "Progress", "Decisions", "Discovery"],
      reversed: ["Personal goals", "Inner alignment", "Fear of unknown"]
    },
    meaning: {
      upright: "Plan for the future and broaden your horizons. Make decisions with confidence.",
      reversed: "Focus on your personal goals and alignment before moving forward."
    },
    imageUrl: "/cards/wands_02.jpg"
  },
  {
    id: 24,
    name: "Three of Wands",
    arcana: "minor",
    suit: "wands",
    number: 3,
    keywords: {
      upright: ["Progress", "Expansion", "Foresight", "Overseas opportunities"],
      reversed: ["Playing small", "Lack of foresight", "Unexpected delays"]
    },
    meaning: {
      upright: "Your plans are bearing fruit. Look for opportunities to expand your horizons.",
      reversed: "You may be playing small or facing delays. Think bigger."
    },
    imageUrl: "/cards/wands_03.jpg"
  },
  {
    id: 25,
    name: "Four of Wands",
    arcana: "minor",
    suit: "wands",
    number: 4,
    keywords: {
      upright: ["Celebration", "Joy", "Harmony", "Relaxation", "Homecoming"],
      reversed: ["Personal celebration", "Inner harmony", "Conflict with family"]
    },
    meaning: {
      upright: "Celebrate your success and enjoy harmony with loved ones. A happy homecoming.",
      reversed: "Find inner harmony and celebrate your personal achievements."
    },
    imageUrl: "/cards/wands_04.jpg"
  },
  {
    id: 26,
    name: "Five of Wands",
    arcana: "minor",
    suit: "wands",
    number: 5,
    keywords: {
      upright: ["Conflict", "Disagreements", "Competition", "Tension", "Diversity"],
      reversed: ["Inner conflict", "Conflict avoidance", "Agreeing to disagree"]
    },
    meaning: {
      upright: "Expect competition or conflict. divergent views can lead to better solutions.",
      reversed: "You may be avoiding necessary conflict or experiencing inner turmoil."
    },
    imageUrl: "/cards/wands_05.jpg"
  },
  {
    id: 27,
    name: "Six of Wands",
    arcana: "minor",
    suit: "wands",
    number: 6,
    keywords: {
      upright: ["Success", "Public recognition", "Progress", "Confidence"],
      reversed: ["Private achievement", "Personal definition of success", "Fall from grace"]
    },
    meaning: {
      upright: "Victory and public recognition are yours. Be proud of your achievements.",
      reversed: "Define success on your own terms. Don't rely on external validation."
    },
    imageUrl: "/cards/wands_06.jpg"
  },
  {
    id: 28,
    name: "Seven of Wands",
    arcana: "minor",
    suit: "wands",
    number: 7,
    keywords: {
      upright: ["Challenge", "Competition", "Protection", "Perseverance"],
      reversed: ["Exhaustion", "Giving up", "Overwhelmed"]
    },
    meaning: {
      upright: "Stand your ground and defend your position. You have the strength to prevail.",
      reversed: "You may be feeling overwhelmed or ready to give up. Pick your battles."
    },
    imageUrl: "/cards/wands_07.jpg"
  },
  {
    id: 29,
    name: "Eight of Wands",
    arcana: "minor",
    suit: "wands",
    number: 8,
    keywords: {
      upright: ["Movement", "Fast paced change", "Action", "Alignment"],
      reversed: ["Delays", "Frustration", "Resisting change", "Internal alignment"]
    },
    meaning: {
      upright: "Things are moving quickly. Strike while the iron is hot.",
      reversed: "You may be facing delays or resisting the pace of change. Slow down and align."
    },
    imageUrl: "/cards/wands_08.jpg"
  },
  {
    id: 30,
    name: "Nine of Wands",
    arcana: "minor",
    suit: "wands",
    number: 9,
    keywords: {
      upright: ["Resilience", "Courage", "Persistence", "Test of faith"],
      reversed: ["Inner resources", "Struggle", "Overwhelmed", "Defensive"]
    },
    meaning: {
      upright: "Keep going, even when you are tired. Your resilience is your strength.",
      reversed: "You may be feeling defensive or overwhelmed. Trust in your inner resources."
    },
    imageUrl: "/cards/wands_09.jpg"
  },
  {
    id: 31,
    name: "Ten of Wands",
    arcana: "minor",
    suit: "wands",
    number: 10,
    keywords: {
      upright: ["Burden", "Extra responsibility", "Hard work", "Completion"],
      reversed: ["Doing it all", "Carrying the burden", "Delegation", "Release"]
    },
    meaning: {
      upright: "You are carrying a heavy load. Push through to completion, but know your limits.",
      reversed: "You are taking on too much. Learn to delegate or release burdens."
    },
    imageUrl: "/cards/wands_10.jpg"
  },
  {
    id: 32,
    name: "Page of Wands",
    arcana: "minor",
    suit: "wands",
    number: 11,
    keywords: {
      upright: ["Inspiration", "Ideas", "Discovery", "Limitless potential"],
      reversed: ["Newly found ideas", "Redirecting energy", "Self-limiting beliefs"]
    },
    meaning: {
      upright: "A new idea or passion is emerging. Explore it with curiosity.",
      reversed: "You may be feeling uninspired or limited by your own beliefs. Break free."
    },
    imageUrl: "/cards/wands_11.jpg"
  },
  {
    id: 33,
    name: "Knight of Wands",
    arcana: "minor",
    suit: "wands",
    number: 12,
    keywords: {
      upright: ["Energy", "Passion", "Inspired action", "Adventure"],
      reversed: ["Passion project", "Haste", "Scattered energy", "Delays"]
    },
    meaning: {
      upright: "Pursue your passions with energy and enthusiasm. Take inspired action.",
      reversed: "You may be acting hastily or scattering your energy. Focus your passion."
    },
    imageUrl: "/cards/wands_12.jpg"
  },
  {
    id: 34,
    name: "Queen of Wands",
    arcana: "minor",
    suit: "wands",
    number: 13,
    keywords: {
      upright: ["Courage", "Confidence", "Independence", "Social butterfly"],
      reversed: ["Self-respect", "Self-confidence", "Introverted", "Re-establish sense of self"]
    },
    meaning: {
      upright: "Be bold and confident. You have the charisma to lead and inspire others.",
      reversed: "You may be doubting yourself or feeling introverted. Reclaim your confidence."
    },
    imageUrl: "/cards/wands_13.jpg"
  },
  {
    id: 35,
    name: "King of Wands",
    arcana: "minor",
    suit: "wands",
    number: 14,
    keywords: {
      upright: ["Natural-born leader", "Vision", "Entrepreneur", "Honor"],
      reversed: ["Impulsive", "Haste", "Ruthless", "High expectations"]
    },
    meaning: {
      upright: "Lead with vision and honor. You have the power to create your own destiny.",
      reversed: "You may be acting ruthlessly or impulsively. Lead with integrity."
    },
    imageUrl: "/cards/wands_14.jpg"
  },

  // MINOR ARCANA - CUPS
  {
    id: 36,
    name: "Ace of Cups",
    arcana: "minor",
    suit: "cups",
    number: 1,
    keywords: {
      upright: ["Love", "New feelings", "Compassion", "Creativity", "Intuition"],
      reversed: ["Self-love", "Intuition", "Repressed emotions"]
    },
    meaning: {
      upright: "Open your heart to new love and compassion. Your intuition is strong.",
      reversed: "Focus on self-love and healing. Don't repress your emotions."
    },
    imageUrl: "/cards/cups_01.jpg"
  },
  {
    id: 37,
    name: "Two of Cups",
    arcana: "minor",
    suit: "cups",
    number: 2,
    keywords: {
      upright: ["Unified love", "Partnership", "Mutual attraction"],
      reversed: ["Self-love", "Break-ups", "Disharmony", "Distrust"]
    },
    meaning: {
      upright: "A deep connection or partnership is forming. Mutual respect and love.",
      reversed: "There may be disharmony or a break-up in a relationship. Focus on self-love."
    },
    imageUrl: "/cards/cups_02.jpg"
  },
  {
    id: 38,
    name: "Three of Cups",
    arcana: "minor",
    suit: "cups",
    number: 3,
    keywords: {
      upright: ["Celebration", "Friendship", "Creativity", "Collaborations"],
      reversed: ["Independence", "Alone time", "Hardcore partying", "Gossip"]
    },
    meaning: {
      upright: "Celebrate with friends and loved ones. Collaboration leads to creativity.",
      reversed: "You may need some alone time or are overindulging in social activities."
    },
    imageUrl: "/cards/cups_03.jpg"
  },
  {
    id: 39,
    name: "Four of Cups",
    arcana: "minor",
    suit: "cups",
    number: 4,
    keywords: {
      upright: ["Meditation", "Contemplation", "Apathy", "Re-evaluation"],
      reversed: ["Retreat", "Withdrawal", "Checking in for alignment"]
    },
    meaning: {
      upright: "You may be feeling apathetic or uninspired. Look within for answers.",
      reversed: "You are withdrawing to realign with your purpose. Don't shut others out."
    },
    imageUrl: "/cards/cups_04.jpg"
  },
  {
    id: 40,
    name: "Five of Cups",
    arcana: "minor",
    suit: "cups",
    number: 5,
    keywords: {
      upright: ["Regret", "Failure", "Disappointment", "Pessimism"],
      reversed: ["Personal setbacks", "Self-forgiveness", "Moving on"]
    },
    meaning: {
      upright: "Don't cry over spilt milk. Acknowledge your grief but look for the positives remaining.",
      reversed: "You are ready to forgive yourself and move on from past disappointments."
    },
    imageUrl: "/cards/cups_05.jpg"
  },
  {
    id: 41,
    name: "Six of Cups",
    arcana: "minor",
    suit: "cups",
    number: 6,
    keywords: {
      upright: ["Revisiting the past", "Childhood memories", "Innocence", "Joy"],
      reversed: ["Living in the past", "Forgiveness", "Lack of playfulness"]
    },
    meaning: {
      upright: "Reconnect with your inner child and happy memories. Embracing innocence.",
      reversed: "You may be stuck in the past or refusing to forgive. Let go."
    },
    imageUrl: "/cards/cups_06.jpg"
  },
  {
    id: 42,
    name: "Seven of Cups",
    arcana: "minor",
    suit: "cups",
    number: 7,
    keywords: {
      upright: ["Opportunities", "Choices", "Wishful thinking", "Illusion"],
      reversed: ["Alignment", "Personal values", "Overwhelmed by choices"]
    },
    meaning: {
      upright: "You have many options, but not all are real. discern carefully.",
      reversed: "You may be feeling overwhelmed by choices. align with your values."
    },
    imageUrl: "/cards/cups_07.jpg"
  },
  {
    id: 43,
    name: "Eight of Cups",
    arcana: "minor",
    suit: "cups",
    number: 8,
    keywords: {
      upright: ["Disappointment", "Abandonment", "Withdrawal", "Escapism"],
      reversed: ["Trying one more time", "Indecision", "Aimless drifting", "Walking away"]
    },
    meaning: {
      upright: "It may be time to walk away from a situation that no longer serves you.",
      reversed: "You may be drifting aimlessly or afraid to leave a bad situation."
    },
    imageUrl: "/cards/cups_08.jpg"
  },
  {
    id: 44,
    name: "Nine of Cups",
    arcana: "minor",
    suit: "cups",
    number: 9,
    keywords: {
      upright: ["Contentment", "Satisfaction", "Gratitude", "Wish come true"],
      reversed: ["Inner happiness", "Materialism", "Dissatisfaction", "Indulgence"]
    },
    meaning: {
      upright: "Your wishes are coming true. Enjoy this time of satisfaction and gratitude.",
      reversed: "You may be seeking happiness in material things. Look within for true contentment."
    },
    imageUrl: "/cards/cups_09.jpg"
  },
  {
    id: 45,
    name: "Ten of Cups",
    arcana: "minor",
    suit: "cups",
    number: 10,
    keywords: {
      upright: ["Divine love", "Blissful relationships", "Harmony", "Alignment"],
      reversed: ["Disconnection", "Misaligned values", "Struggling relationships"]
    },
    meaning: {
      upright: "You are experiencing deep emotional fulfillment and harmony in relationships.",
      reversed: "There may be a disconnection or misalignment in your relationships. Seek harmony."
    },
    imageUrl: "/cards/cups_10.jpg"
  },
  {
    id: 46,
    name: "Page of Cups",
    arcana: "minor",
    suit: "cups",
    number: 11,
    keywords: {
      upright: ["Creative opportunities", "Intuitive messages", "Curiosity"],
      reversed: ["New ideas", "Doubting intuition", "Creative blocks", "Emotional immaturity"]
    },
    meaning: {
      upright: "Be open to creative opportunities and intuitive messages. curiosity leads to discovery.",
      reversed: "You may be blocking your creativity or invalidating your feelings."
    },
    imageUrl: "/cards/cups_11.jpg"
  },
  {
    id: 47,
    name: "Knight of Cups",
    arcana: "minor",
    suit: "cups",
    number: 12,
    keywords: {
      upright: ["Creativity", "Romance", "Charm", "Imagination", "Beauty"],
      reversed: ["Overactive imagination", "Unrealistic", "Jealousy", "Moodiness"]
    },
    meaning: {
      upright: "Follow your heart and pursue your romantic or creative ideals.",
      reversed: "You may be being unrealistic or moody. Ground your imagination."
    },
    imageUrl: "/cards/cups_12.jpg"
  },
  {
    id: 48,
    name: "Queen of Cups",
    arcana: "minor",
    suit: "cups",
    number: 13,
    keywords: {
      upright: ["Compassionate", "Caring", "Emotionally stable", "Intuitive"],
      reversed: ["Inner feelings", "Self-care", "Self-love", "Co-dependency"]
    },
    meaning: {
      upright: "Lead with compassion and intuition. Support others with emotional stability.",
      reversed: "You may be neglecting your own needs or becoming co-dependent. Practice self-care."
    },
    imageUrl: "/cards/cups_13.jpg"
  },
  {
    id: 49,
    name: "King of Cups",
    arcana: "minor",
    suit: "cups",
    number: 14,
    keywords: {
      upright: ["Emotionally balanced", "Compassionate", "Diplomatic"],
      reversed: ["Self-compassion", "Inner feelings", "Moodiness", "Emotional manipulation"]
    },
    meaning: {
      upright: "Master your emotions and lead with diplomacy and compassion.",
      reversed: "You may be manipulating others or struggling with mood swings. Find balance."
    },
    imageUrl: "/cards/cups_14.jpg"
  },

  // MINOR ARCANA - SWORDS
  {
    id: 50,
    name: "Ace of Swords",
    arcana: "minor",
    suit: "swords",
    number: 1,
    keywords: {
      upright: ["Breakthroughs", "New ideas", "Mental clarity", "Success"],
      reversed: ["Inner clarity", "Re-thinking an idea", "Clouded judgment"]
    },
    meaning: {
      upright: "A new idea or breakthrough brings mental clarity. Success is within reach.",
      reversed: "You may be confused or second-guessing yourself. Seek inner clarity."
    },
    imageUrl: "/cards/swords_01.jpg"
  },
  {
    id: 51,
    name: "Two of Swords",
    arcana: "minor",
    suit: "swords",
    number: 2,
    keywords: {
      upright: ["Difficult decisions", "Weighing options", "An impass", "Avoidance"],
      reversed: ["Indecision", "Confusion", "Information overload", "Stalemate"]
    },
    meaning: {
      upright: "You are facing a difficult decision. Weigh your options carefully.",
      reversed: "You are stuck in indecision or overwhelmed. Make a choice to move forward."
    },
    imageUrl: "/cards/swords_02.jpg"
  },
  {
    id: 52,
    name: "Three of Swords",
    arcana: "minor",
    suit: "swords",
    number: 3,
    keywords: {
      upright: ["Heartbreak", "Emotional pain", "Sorrow", "Grief", "Hurt"],
      reversed: ["Negative self-talk", "Releasing pain", "Optimism", "Forgiveness"]
    },
    meaning: {
      upright: "You are experiencing emotional pain or heartbreak. Allow yourself to grieve.",
      reversed: "You are healing from past pain and releasing negative self-talk."
    },
    imageUrl: "/cards/swords_03.jpg"
  },
  {
    id: 53,
    name: "Four of Swords",
    arcana: "minor",
    suit: "swords",
    number: 4,
    keywords: {
      upright: ["Rest", "Relaxation", "Meditation", "Contemplation", "Recuperation"],
      reversed: ["Exhaustion", "Burn-out", "Deep contemplation", "Stagnation"]
    },
    meaning: {
      upright: "Take a break and rest. Meditation and contemplation will restore your energy.",
      reversed: "You may be burned out or stagnant. It's time to wake up and move."
    },
    imageUrl: "/cards/swords_04.jpg"
  },
  {
    id: 54,
    name: "Five of Swords",
    arcana: "minor",
    suit: "swords",
    number: 5,
    keywords: {
      upright: ["Conflict", "Disagreements", "Competition", "Defeat", "Winning at all costs"],
      reversed: ["Reconciliation", "Making amends", "Past resentment"]
    },
    meaning: {
      upright: "Conflict implies a winner and a loser. Is winning worth the cost?",
      reversed: "You are ready to reconcile and make amends. Let go of past resentment."
    },
    imageUrl: "/cards/swords_05.jpg"
  },
  {
    id: 55,
    name: "Six of Swords",
    arcana: "minor",
    suit: "swords",
    number: 6,
    keywords: {
      upright: ["Transition", "Change", "Rite of passage", "Releasing baggage"],
      reversed: ["Personal transition", "Resistance to change", "Unfinished business"]
    },
    meaning: {
      upright: "You are moving away from difficulties toward calm waters. embracing transition.",
      reversed: "You may be resisting change or carrying unfinished business. Let go."
    },
    imageUrl: "/cards/swords_06.jpg"
  },
  {
    id: 56,
    name: "Seven of Swords",
    arcana: "minor",
    suit: "swords",
    number: 7,
    keywords: {
      upright: ["Betrayal", "Deception", "Getting away with something", "Stealth"],
      reversed: ["Mental challenges", "Breaking free", "Keeping secrets", "Imposter syndrome"]
    },
    meaning: {
      upright: "Someone may be deceiving you, or you are acting stealthily. proceeding with caution.",
      reversed: "You may be suffering from imposter syndrome or keeping secrets. Come clean."
    },
    imageUrl: "/cards/swords_07.jpg"
  },
  {
    id: 57,
    name: "Eight of Swords",
    arcana: "minor",
    suit: "swords",
    number: 8,
    keywords: {
      upright: ["Negative thoughts", "Self-imposed restriction", "Imprisonment", "Victim mentality"],
      reversed: ["Self-limiting beliefs", "Inner critic", "Releasing negative thoughts"]
    },
    meaning: {
      upright: "You feel trapped, but the restrictions are self-imposed. Change your mindset to free yourself.",
      reversed: "You are releasing limiting beliefs and quieting your inner critic."
    },
    imageUrl: "/cards/swords_08.jpg"
  },
  {
    id: 58,
    name: "Nine of Swords",
    arcana: "minor",
    suit: "swords",
    number: 9,
    keywords: {
      upright: ["Anxiety", "Worry", "Fear", "Depression", "Nightmares"],
      reversed: ["Inner turmoil", "Deep-seated fears", "Secrets", "Releasing worry"]
    },
    meaning: {
      upright: "Anxiety and fear are keeping you up at night. Address the root cause of your worry.",
      reversed: "You are releasing worry and facing your deep-seated fears."
    },
    imageUrl: "/cards/swords_09.jpg"
  },
  {
    id: 59,
    name: "Ten of Swords",
    arcana: "minor",
    suit: "swords",
    number: 10,
    keywords: {
      upright: ["Painful endings", "Deep wounds", "Betrayal", "Loss", "Crisis"],
      reversed: ["Recovery", "Regeneration", "Resisting an inevitable end"]
    },
    meaning: {
      upright: "You have hit rock bottom. The only way is up. Accept the ending and start healing.",
      reversed: "You are recovering from a painful ending. Regeneration is possible."
    },
    imageUrl: "/cards/swords_10.jpg"
  },
  {
    id: 60,
    name: "Page of Swords",
    arcana: "minor",
    suit: "swords",
    number: 11,
    keywords: {
      upright: ["New ideas", "Curiosity", "Thirst for knowledge", "New ways of communicating"],
      reversed: ["Self-expression", "All talk and no action", "Haste", "Scattered energy"]
    },
    meaning: {
      upright: "Explore new ideas and communicate clearly. Your curiosity will lead to success.",
      reversed: "You may be talking more than acting or scattering your energy. Focus."
    },
    imageUrl: "/cards/swords_11.jpg"
  },
  {
    id: 61,
    name: "Knight of Swords",
    arcana: "minor",
    suit: "swords",
    number: 12,
    keywords: {
      upright: ["Ambitious", "Action-oriented", "Driven to succeed", "Fast-thinking"],
      reversed: ["Restless", "Unfocused", "Impulsive", "Burnout"]
    },
    meaning: {
      upright: "Take decisive action and pursue your goals with ambition.",
      reversed: "You may be acting impulsively or risking burnout. Slow down."
    },
    imageUrl: "/cards/swords_12.jpg"
  },
  {
    id: 62,
    name: "Queen of Swords",
    arcana: "minor",
    suit: "swords",
    number: 13,
    keywords: {
      upright: ["Independent", "Unbiased judgment", "Boundaries", "Direct communication"],
      reversed: ["Overly-emotional", "Easily influenced", "Bitchy", "Cold-hearted"]
    },
    meaning: {
      upright: "Think clearly and speak your truth. Maintain healthy boundaries.",
      reversed: "You may be coming across as cold or overly emotional. Find balance."
    },
    imageUrl: "/cards/swords_13.jpg"
  },
  {
    id: 63,
    name: "King of Swords",
    arcana: "minor",
    suit: "swords",
    number: 14,
    keywords: {
      upright: ["Mental clarity", "Intellectual power", "Authority", "Truth"],
      reversed: ["Quiet power", "Inner truth", "Misuse of power", "Manipulation"]
    },
    meaning: {
      upright: "Lead with intellect and authority. Seek the truth in all matters.",
      reversed: "You may be misusing your power or manipulating others. Act with integrity."
    },
    imageUrl: "/cards/swords_14.jpg"
  },

  // MINOR ARCANA - PENTACLES
  {
    id: 64,
    name: "Ace of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 1,
    keywords: {
      upright: ["A new financial or career opportunity", "Manifestation", "Abundance"],
      reversed: ["Lost opportunity", "Lack of planning and foresight"]
    },
    meaning: {
      upright: "A new opportunity for abundance and success is here. Plant the seeds for the future.",
      reversed: "You may be missing an opportunity due to lack of planning. Be proactive."
    },
    imageUrl: "/cards/pentacles_01.jpg"
  },
  {
    id: 65,
    name: "Two of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 2,
    keywords: {
      upright: ["Multiple priorities", "Time management", "Prioritization", "Adaptability"],
      reversed: ["Over-committed", "Disorganization", "Reprioritization"]
    },
    meaning: {
      upright: "Balance your priorities and manage your time wisely. Adapt to changes.",
      reversed: "You may be over-committed or disorganized. Re-prioritize your tasks."
    },
    imageUrl: "/cards/pentacles_02.jpg"
  },
  {
    id: 66,
    name: "Three of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 3,
    keywords: {
      upright: ["Teamwork", "Collaboration", "Learning", "Implementation"],
      reversed: ["Disharmony", "Misalignment", "Working alone"]
    },
    meaning: {
      upright: "Collaborate with others to achieve success. Learn from those around you.",
      reversed: "There may be disharmony in your team. try to work together."
    },
    imageUrl: "/cards/pentacles_03.jpg"
  },
  {
    id: 67,
    name: "Four of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 4,
    keywords: {
      upright: ["Saving money", "Security", "Conservatism", "Scarcity", "Control"],
      reversed: ["Over-spending", "Greed", "Self-protection"]
    },
    meaning: {
      upright: "Save your resources and value security. But don't let fear of scarcity control you.",
      reversed: "You may be spending recklessly or holding on too tight. Find a balance."
    },
    imageUrl: "/cards/pentacles_04.jpg"
  },
  {
    id: 68,
    name: "Five of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 5,
    keywords: {
      upright: ["Financial loss", "Poverty", "Lack mindset", "Isolation", "Worry"],
      reversed: ["Recovery from financial loss", "Spiritual poverty"]
    },
    meaning: {
      upright: "You may be experiencing financial hardship or isolation. Seek help if needed.",
      reversed: "You are recovering from loss and finding hope. Focus on spiritual wealth."
    },
    imageUrl: "/cards/pentacles_05.jpg"
  },
  {
    id: 69,
    name: "Six of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 6,
    keywords: {
      upright: ["Giving", "Receiving", "Sharing wealth", "Generosity", "Charity"],
      reversed: ["Self-care", "Unpaid debt", "One-sided charity"]
    },
    meaning: {
      upright: "Give generously and receive with gratitude. Balance the flow of wealth.",
      reversed: "Make sure you are not giving more than you can afford. Take care of yourself."
    },
    imageUrl: "/cards/pentacles_06.jpg"
  },
  {
    id: 70,
    name: "Seven of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 7,
    keywords: {
      upright: ["Long-term view", "Sustainable results", "Perseverance", "Investment"],
      reversed: ["Lack of long-term vision", "Limited success or reward"]
    },
    meaning: {
      upright: "Patience and perseverance will pay off. Invest in your long-term success.",
      reversed: "You may be frustrated by lack of progress. Re-evaluate your strategy."
    },
    imageUrl: "/cards/pentacles_07.jpg"
  },
  {
    id: 71,
    name: "Eight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 8,
    keywords: {
      upright: ["Apprenticeship", "Repetitive tasks", "Mastery", "Skill development"],
      reversed: ["Self-development", "Perfectionism", "Misdirected activity"]
    },
    meaning: {
      upright: "Master your craft through practice and dedication. Focus on the details.",
      reversed: "Don't let perfectionism hold you back. focus on personal growth."
    },
    imageUrl: "/cards/pentacles_08.jpg"
  },
  {
    id: 72,
    name: "Nine of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 9,
    keywords: {
      upright: ["Abundance", "Luxury", "Self-sufficiency", "Financial independence"],
      reversed: ["Self-worth", "Over-investment in work", "Hustle"]
    },
    meaning: {
      upright: "Enjoy the fruits of your labor. You have achieved financial independence and luxury.",
      reversed: "Don't sacrifice your self-worth for material gain. Find balance in work."
    },
    imageUrl: "/cards/pentacles_09.jpg"
  },
  {
    id: 73,
    name: "Ten of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 10,
    keywords: {
      upright: ["Wealth", "Financial security", "Family", "Long-term success", "Legacy"],
      reversed: ["The dark side of wealth", "Financial failure or loss"]
    },
    meaning: {
      upright: "You are building a lasting legacy for your family. Enjoy long-term success.",
      reversed: "Be wary of the dark side of wealth. ensure your financial foundation is stable."
    },
    imageUrl: "/cards/pentacles_10.jpg"
  },
  {
    id: 74,
    name: "Page of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 11,
    keywords: {
      upright: ["Manifestation", "Financial opportunity", "Skill development"],
      reversed: ["Procrastination", "Learn from failure", "Lack of progress"]
    },
    meaning: {
      upright: "A new financial opportunity is manifesting. develop the skills to seize it.",
      reversed: "You may be procrastinating or fearing failure. Learn from mistakes."
    },
    imageUrl: "/cards/pentacles_11.jpg"
  },
  {
    id: 75,
    name: "Knight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 12,
    keywords: {
      upright: ["Hard work", "Productivity", "Routine", "Conservatism"],
      reversed: ["Self-discipline", "Boredom", "Feeling 'stuck'", "Perfectionism"]
    },
    meaning: {
      upright: "Work hard and stick to your routine. Consistency leads to success.",
      reversed: "You may be feeling stuck or bored. Shake up your routine."
    },
    imageUrl: "/cards/pentacles_12.jpg"
  },
  {
    id: 76,
    name: "Queen of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 13,
    keywords: {
      upright: ["Nurturing", "Practicality", "Providing", "Financial security"],
      reversed: ["Work/home conflict", "Self-care", "Smothering", "Materialism"]
    },
    meaning: {
      upright: "Nurture yourself and those around you. Create a secure and comfortable home.",
      reversed: "You may be struggling to balance work and home. Prioritize self-care."
    },
    imageUrl: "/cards/pentacles_13.jpg"
  },
  {
    id: 77,
    name: "King of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 14,
    keywords: {
      upright: ["Wealth", "Business", "Leadership", "Security", "Abundance"],
      reversed: ["Financially inept", "Obsessed with wealth and status", "Stubborn"]
    },
    meaning: {
      upright: "Lead with practical wisdom and create abundance for all.",
      reversed: "Don't become obsessed with wealth. Be open to new ideas."
    },
    imageUrl: "/cards/pentacles_14.jpg"
  }
];
