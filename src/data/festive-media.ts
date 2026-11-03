const image = (name: string, alt: string) => ({
  src: `/images/festive/${name}.webp`,
  alt,
  width: 1536,
  height: 1024,
});

const manali = image("manali-christmas", "Snowy Manali-inspired timber lodge with a glowing Christmas tree, fairy lights and Himalayan peaks at dusk");

// Original AI-generated destination inspiration; these scenes do not identify booked stays.
export const festiveMedia = {
  hero: manali,
  manali,
  kashmir: image("kashmir-new-year", "Festive Kashmiri houseboats and a lantern-lit shikara on a winter lake beneath snowy mountains"),
  jibhi: image("jibhi-christmas", "Jibhi-inspired riverside timber cottage and footbridge with Christmas lights among snowy deodar trees"),
  bir: image("bir-new-year", "Warm festive lights on a Bir-inspired cafe terrace overlooking the Kangra valley and Dhauladhar mountains"),
  mcleodganj: image("mcleodganj-christmas", "Glowing trekking tents and a lit Christmas tree on a snowy Triund-inspired ridge beneath the Dhauladhar range"),
  jaisalmer: image("jaisalmer-new-year", "Lantern-lit Rajasthan desert camp with festive dining, golden dunes and a distant camel at twilight"),
  chopta: image("chopta-christmas", "Snowy Chopta-inspired forest campsite with warm holiday lights and Garhwal Himalayan peaks"),
  spiti: image("spiti-new-year", "Winter Spiti-inspired village with whitewashed flat-roof homes, subtle festive lights and stark snowy mountains"),
  auli: image("auli-new-year", "Auli-inspired snowy ski meadow and Himalayan peaks beside a lodge with warm holiday lights"),
  gulmarg: image("gulmarg-christmas", "Snowy Gulmarg-inspired pine meadow with a warmly lit festive lodge and distant mountain gondola"),
  kasol: image("kasol-new-year", "Kasol-inspired riverside cafe with holiday lights beside the Parvati River and winter mountains"),
  himachal: image("himachal-new-year", "Snow-dusted Himachal mountain road and a homestay glowing with festive lights among deodar trees"),
  choptaAuli: image("chopta-auli-new-year", "Uttarakhand winter meadow with distant trekkers, snowy Himalayan peaks and a terrace glowing with holiday lights"),
} as const;
