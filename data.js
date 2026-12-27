// ===== Edit everything here =====
const CONFIG = {
  START_YEAR: 2026,
  MONTH: 11,
  START_DAY: 21,
  END_DAY: 31,
  UNLOCK_ALL: false,   // true = open every drawer
  MUSIC: "background.mp3",  // background song
  MUSIC_VOLUME: 0.25,
  SENDER_NAME: "Mahmoud",
  RECIPIENT_NAME: "Nora",
  THEME_TEXT: {
    hero: "Flowers for you, Nora 🌸",
    title: "11 Little Surprises, Just For You",
    allOpen: "All 11 surprises are unlocked! Happy New Year, my love ❤️"
  }
};

const DRAWERS = [
{ day:21, c:"#ebe0e6", light:true, type:"letter", title:"Our Story", emoji:"❤️", sub:"Day one of our eleven",
  greet:"My Love, Nora",
  p:["It started when university started. I didn’t know then that one person would become my favorite part of all of it.",
     "Three years with you, and I still get happy when your name shows up on my phone.",
     "I know your two favorite things in the world are me and flowers. So here I am, bringing you both: eleven little drawers, like a bouquet you open one bloom at a time 🌷"] },

{ day:22, c:"#c2416f", type:"flipcards", title:"6 Reasons I Love You", emoji:"💕", sub:"Day two of our eleven",
  greet:"Only six?", p:["I could write a hundred. Tap each card."],
  cards:[["Your Smile","It fixes my day before you say a word."],
    ["Your Heart","You care so deeply, and I’m lucky to be someone you care about."],
    ["Your Voice","It’s where I calm down."],
    ["Your Laugh","I’d say silly things all day just to hear it."],
    ["Your Faith in Me","You believe in me when I forget how to."],
    ["Just You","No reason needed. You’re Nora."]] },

{ day:23, c:"#5d426c", type:"memories", title:"My Favorite View", emoji:"📸", sub:"Day three of our eleven",
  greet:"Look at you", p:["Every photo here is of my favorite person."],
  photos:[
    { image:"photo_2026-12-27_20-09-08.jpg", caption:"My favorite smile" },
    { image:"photo_2026-12-27_20-09-23.jpg", caption:"Still the prettiest to me" },
    { image:"photo_2026-12-27_20-09-27.jpg", caption:"The girl I fell for" }] },

{ day:24, c:"#6d5a7e", type:"jar", title:"Little Love Notes", emoji:"💌", sub:"Day four of our eleven",
  greet:"Pull a note", p:["For any day you need reminding. Each one is a petal from me 🌸"],
  notes:["I love you on your quiet days too.","You’re the first person I want to tell good news.",
    "Your happiness matters to me more than winning any argument.","I’m proud of you, even for the small things.",
    "You make ordinary days feel special.","I’d choose you again.","You love flowers and me. I’m trying not to be jealous of the flowers 🌹"] },

{ day:25, c:"#dad4e8", light:true, type:"playlist", title:"Songs That Remind Me of You", emoji:"🎶", sub:"Day five of our eleven",
  greet:"Listen with me", p:["Press play and think of us."],
  songs:[ // change titles to the real song names
    { title:"your favourit", mood:"bts", file:"swim.mp3" },
    { title:"my promise to you", mood:"safe", file:"kol wa3d.mp3" },
    { title:"noneeee", mood:"loveeee", file:"ashan habeby.mp3" },
    { title:"You and me", mood:"Forever mood", file:"qasr ba3ed.mp3" }] },

{ day:26, c:"#8d7f97", type:"coupons", title:"Love Vouchers", emoji:"🎟️", sub:"Day six of our eleven",
  greet:"Redeem anytime", p:["No expiry date."],
  coupons:["A bouquet of your favorite flowers, from me 💐","Coffee and dessert on me","I listen, you talk, no interruptions","One argument you win automatically"] },

{ day:27, c:"#798ba8", type:"quiz", title:"The Us Quiz", emoji:"💘", sub:"Day seven of our eleven",
  greet:"Pop quiz, my love", p:["Choose carefully."],
  quiz:[
    { q:"When did our story begin?", a:["Last week","When university started","In another life only"], right:1 },
    { q:"What does Nora love most in the world?", a:["Mahmoud and flowers","Waking up early","Homework"], right:0 },
    { q:"If you’re sad, I will…", a:["Disappear","Say “calm down”","Stay until you smile"], right:2 }],
  yes:"Correct, my love!", no:"Nice try, but no." },

{ day:28, c:"#a46b8b", type:"gratitude", title:"Things I Never Say Enough", emoji:"🤍", sub:"Day eight of our eleven",
  greet:"Thank you, Nora",
  p:["Thank you for your patience with me, especially when I don’t make it easy.",
     "Thank you for staying through exams, stress and bad moods, and for making me want to be better.",
     "I don’t always find the words, but I never stop feeling it: I’m so grateful you’re mine and I’m yours."] },

{ day:29, c:"#4f3560", type:"wishes", title:"My Wishes For Your 20th Year", emoji:"🏮", sub:"Day nine of our eleven",
  greet:"Twenty looks good on you already", p:["On 10 March 2027 you turn 20. Here’s what I wish for you."],
  wishes:[["Peace","A calm heart and gentle days."],["Success","Every goal you work for, one step at a time."],
    ["Joy","Big laughs and small happy surprises."],["Flowers","A year in full bloom, and always a reason to smile."]] },

{ day:30, c:"#453056", type:"timecapsule", title:"A Promise Before Midnight", emoji:"⏳", sub:"Day ten of our eleven",
  greet:"My promise",
  p:["I promise to keep choosing you, to listen, and to be on your side as we grow.","Now write a note to future us."] },

{ day:31, c:"#cdbfd8", light:true, type:"finale", title:"Happy New Year, My Love", emoji:"🎆", sub:"The Final Day",
  greet:"Nora, my love",
  p:["Three years. We met university as two people finding our way, and somewhere along it you became home to me.",
     "I love how you laugh, how you care, and how life feels lighter when you’re in it.",
     "This year you’ll turn twenty, and I want to be there to celebrate you, then and in every chapter we build together.",
     "You love me and you love flowers, so I promise you’ll keep having both 🌷","Happy New Year, my love. I love you."],
  signoff:"Forever yours, Mahmoud ❤️" }
];
