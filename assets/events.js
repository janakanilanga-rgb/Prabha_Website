/* =========================================================
   NEWS & EVENTS — this is the only file you edit to add posts.

   How to add something:
   1. Copy one block { ... }, (from "{" to "},") and paste it at the top of the list.
   2. Change the text. Keep the quotes and the commas.
   3. Save and upload the site again. Done!

   Fields
     date     "YYYY-MM-DD"  (required)
     type     "event" or "news"
     time     start time "18:00"      (events only, optional)
     endTime  end time   "19:30"      (events only, optional)
     free     true or false           (events only)
     title    { en: "...", si: "..." }
     place    { en: "...", si: "..." } (optional)
     text     { en: "...", si: "..." }
     join     { en: "...", si: "..." } (optional: how to take part)

   Events move from "Upcoming" to "Past" automatically once the
   date has passed. You don't have to do anything.

   The items below are SAMPLES — replace them with real ones.
   ========================================================= */

window.PRABHA_EVENTS = [

  {
    date: "2027-02-14",
    type: "event",
    time: "09:00",
    endTime: "12:00",
    free: true,
    title: {
      en: "[Sample] Dhamma Discussion: Meeting Anger with Mindfulness",
      si: "[නිදර්ශන] ධර්ම සාකච්ඡාව: සිහියෙන් කෝපය හඳුනා ගැනීම"
    },
    place: {
      en: "Community hall, Colombo",
      si: "ප්‍රජා ශාලාව, කොළඹ"
    },
    text: {
      en: "An open conversation about anger, with simple teachings and practices from the Dhamma. Everyone is welcome.",
      si: "කෝපය පිළිබඳ විවෘත සාකච්ඡාවක්; ධර්මයෙන් ලැබෙන සරල ඉගැන්වීම් සහ පුහුණු කිරීම් සමඟ. සැමට සාදරයෙන් ආරාධනා කරමු."
    },
    join: {
      en: "Just come along — no booking needed.",
      si: "කිසිදු වෙන්කිරීමකින් තොරව පැමිණෙන්න."
    }
  },

  {
    date: "2027-01-10",
    type: "event",
    time: "18:00",
    endTime: "19:30",
    free: true,
    title: {
      en: "[Sample] Monthly Evening Meditation",
      si: "[නිදර්ශන] මාසික සවස් භාවනාව"
    },
    place: {
      en: "Community hall, Colombo",
      si: "ප්‍රජා ශාලාව, කොළඹ"
    },
    text: {
      en: "A quiet guided sitting for beginners and regular practitioners, followed by tea and conversation.",
      si: "ආධුනිකයන්ට සහ නිතිපතා භාවනා කරන්නන්ට සුදුසු, මග පෙන්වීම සහිත නිහඬ භාවනා වාරයක්; පසුව තේ පානය සහ කතාබහ."
    },
    join: {
      en: "Please send us a message so we can plan seating.",
      si: "ආසන සැලසුම් කිරීමට කරුණාකර අපට පණිවිඩයක් එවන්න."
    }
  },

  {
    date: "2026-12-01",
    type: "news",
    title: {
      en: "[Sample] Welcome to the new Prabha website",
      si: "[නිදර්ශන] ප්‍රභාගේ නව වෙබ් අඩවියට සාදරයෙන් පිළිගනිමු"
    },
    text: {
      en: "Prabha now has a home online, where children and parents can find out how to learn the Dhamma together. Visit often for news and events.",
      si: "ප්‍රභාට දැන් අන්තර්ජාලයේ නිවහනක් ඇත; මෙහිදී දරුවන්ට සහ දෙමාපියන්ට එක්ව ධර්මය ඉගෙන ගන්නා ආකාරය දැනගත හැක. පුවත් සහ සිදුවීම් සඳහා නිතර පිවිසෙන්න."
    }
  },

  {
    date: "2026-11-15",
    type: "event",
    time: "16:00",
    endTime: "18:00",
    free: true,
    title: {
      en: "[Sample] Opening Gathering",
      si: "[නිදර්ශන] ආරම්භක රැස්වීම"
    },
    place: {
      en: "Colombo",
      si: "කොළඹ"
    },
    text: {
      en: "Our first community gathering, where volunteers and friends came together to begin Prabha's journey.",
      si: "ස්වේච්ඡා සේවකයින් සහ මිතුරන් එක්ව ප්‍රභාගේ ගමන ආරම්භ කළ අපගේ පළමු ප්‍රජා රැස්වීම."
    }
  }

];
