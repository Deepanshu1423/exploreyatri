export type FestiveEdition = "christmas" | "new-year";

export interface FestiveDeparture {
  edition: FestiveEdition;
  label: string;
  startDate: string;
  endDate: string;
  note?: string;
}

export interface FestivePackage {
  slug: string;
  title: string;
  shortTitle: string;
  region: string;
  category: string;
  duration: string;
  summary: string;
  transitNote: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  itinerary: { day: number; title: string; description: string }[];
  inclusions: string[];
  exclusions: string[];
  departures: FestiveDeparture[];
  festiveInclusions: string[];
  festiveExclusions: string[];
  notes: string[];
}

// The supplied festive covers give day/month only. Years and availability remain provisional.
export const festiveDepartureNote =
  "Dates are proposed for Christmas 2026 and New Year 2027. Confirm departure years, final schedules, availability and festive arrangements with ExploreYatri before booking.";

export const festivePackages: FestivePackage[] = [
  {
    "slug": "himachal-manali-kasol-jibhi-tirthan",
    "title": "Himachal Backpacking – Manali, Kasol, Jibhi & Tirthan",
    "shortTitle": "Manali, Kasol, Jibhi & Tirthan",
    "region": "Himachal Pradesh",
    "category": "Backpacking",
    "duration": "4 Nights / 5 Days",
    "summary": "Explore Himachal's mountain towns, riverside villages and beautiful forest trails on a multi-stop journey through Manali, Solang Valley, Kasol, Jibhi and Tirthan. The route combines local sightseeing, scenic drives, optional snow activities and a trek towards Serolsar Lake.",
    "transitNote": "Day 0 overnight departure from Delhi; return to Delhi on Day 6 morning. Duration refers to the core itinerary, not total elapsed travel days.",
    "image": "/images/festive/manali-christmas.webp",
    "imageAlt": "Snowy Manali-inspired timber lodge with a glowing Christmas tree, fairy lights and Himalayan peaks at dusk",
    "highlights": [
      "Hadimba Temple and Old Manali",
      "Solang Valley adventure zone",
      "Atal Tunnel and Sissu excursion",
      "Kasol and Manikaran Sahib",
      "Jibhi Waterfall and local market",
      "Jalori Pass and Serolsar Lake trek"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Overnight Journey: Delhi to Manali",
        "description": "Meet at the confirmed departure point in Delhi for the trip briefing. Begin the overnight road journey to Manali."
      },
      {
        "day": 1,
        "title": "Manali Local Sightseeing",
        "description": "Explore Hadimba Temple, a historic shrine surrounded by cedar forests. Discover Mall Road, cafés and the lanes of Old Manali. Return to the accommodation for an overnight stay in Manali."
      },
      {
        "day": 2,
        "title": "Solang Valley, Atal Tunnel & Sissu",
        "description": "Travel to Solang Valley to enjoy its mountain landscapes. Optional activities such as ziplining, skiing, snow rides or ATV rides can be arranged at an additional charge, subject to availability. Continue towards Atal Tunnel and Sissu when the route is accessible. Return to Manali for the night."
      },
      {
        "day": 3,
        "title": "Manali to Kasol & Manikaran",
        "description": "Drive to Kasol, a riverside town in the Parvati Valley. Visit Manikaran Temple and Manikaran Gurudwara, known for their hot springs. Explore Kasol's market and cafés before the overnight stay."
      },
      {
        "day": 4,
        "title": "Kasol to Jibhi & Tirthan Region",
        "description": "Travel towards Jibhi, with scenic views of the valley and forested villages. Explore Jibhi Waterfall, the local market and nearby cafés. Settle into the accommodation for the night in the Jibhi/Tirthan region."
      },
      {
        "day": 5,
        "title": "Jalori Pass & Serolsar Lake Trek; Return Journey",
        "description": "Drive towards Jalori Pass, known for its panoramic Himalayan views. Walk the forest trail towards Serolsar Lake, subject to trail and weather conditions. Descend and begin the overnight return journey to Delhi."
      },
      {
        "day": 6,
        "title": "Arrival in Delhi",
        "description": "Reach Delhi in the morning; the trip concludes."
      }
    ],
    "inclusions": [
      "Air-conditioned bus or traveller transfers as per the route",
      "Shared accommodation according to your itinerary",
      "Eight meals in total (breakfast/dinner schedule to be reconfirmed)",
      "Trip coordinator",
      "Route permits as agreed in your final itinerary",
      "First-aid kit",
      "Driver allowance, tolls, parking and applicable transport taxes"
    ],
    "exclusions": [
      "GST as applicable",
      "Additional meals, drinks, tea and snacks",
      "Optional adventure activities and attraction tickets not explicitly included",
      "Personal photography or videography charges",
      "Travel insurance",
      "Any service not listed as included",
      "Extra expenses caused by road closures, weather, landslides or other unforeseen disruptions"
    ],
    "departures": [
      {
        "edition": "christmas",
        "label": "Christmas Special",
        "startDate": "2026-12-24",
        "endDate": "2026-12-30"
      },
      {
        "edition": "new-year",
        "label": "New Year Special",
        "startDate": "2026-12-30",
        "endDate": "2027-01-05"
      }
    ],
    "festiveInclusions": [
      "Delhi–Manali and Aut–Delhi AC Volvo transfers with local traveller/cab transport.",
      "Two nights in Manali, one night in Kasol and one night in Jibhi.",
      "Eight meals; confirm the breakfast and dinner schedule.",
      "Day 4 river rafting, subject to winter operation and confirmation; bonfire and music if weather permits.",
      "Festive celebration and a surprise gift are planned for the dedicated festive edition; confirm arrangements with ExploreYatri for your selected departure."
    ],
    "festiveExclusions": [
      "5% GST.",
      "Snow-chain or 4x4 vehicle charges if required.",
      "Adventure tickets other than expressly included activities."
    ],
    "notes": [
      "The 4 nights / 5 days duration covers the destination stay. The complete Delhi-to-Delhi journey spans Day 0 through Day 6.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary.",
      "Rafting belongs to the dedicated festive edition and requires confirmation; it is not included in the standard itinerary."
    ]
  },
  {
    "slug": "kashmir-winter-backpacking",
    "title": "Kashmir Winter Backpacking – Srinagar, Gulmarg, Sonamarg & Pahalgam",
    "shortTitle": "Kashmir Winter Backpacking",
    "region": "Kashmir",
    "category": "Winter Backpacking",
    "duration": "5 Nights / 6 Days",
    "summary": "Discover Kashmir's winter beauty through a scenic journey covering Srinagar, Gulmarg, Sonamarg and Pahalgam. Experience snow-covered landscapes, famous valleys, Mughal gardens and a relaxing Dal Lake Shikara ride.",
    "transitNote": "Includes an overnight Delhi–Jammu transfer before Day 1 and an overnight Jammu–Delhi return after Day 6. Delhi arrival is after the sixth sightseeing day.",
    "image": "/images/festive/kashmir-new-year.webp",
    "imageAlt": "Festive Kashmiri houseboats and a lantern-lit shikara on a winter lake beneath snowy mountains",
    "highlights": [
      "Gulmarg and views towards Kongdori/Apharwat",
      "Sonamarg and Sind Valley",
      "Pahalgam, Aru Valley, Betaab Valley and Chandanwari",
      "Mughal gardens and Hazratbal Mosque",
      "Dal Lake Shikara ride",
      "One night in a Srinagar houseboat"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Delhi to Jammu Overnight Journey",
        "description": "Board the overnight bus from the designated Delhi departure point to Jammu."
      },
      {
        "day": 1,
        "title": "Jammu to Srinagar",
        "description": "Transfer from Jammu to Srinagar by the planned local vehicle. Check in and relax after the journey. Dinner and overnight stay in a Srinagar hotel."
      },
      {
        "day": 2,
        "title": "Gulmarg Day Excursion",
        "description": "Travel to Gulmarg to explore the winter scenery and ski slopes. Optional Gondola rides, sledging, pony rides and ATV rides are at additional cost and subject to operation. Return to Srinagar for dinner and the overnight stay."
      },
      {
        "day": 3,
        "title": "Sonamarg Excursion",
        "description": "Drive through the scenic Sind Valley to Sonamarg. Explore the snowy landscapes; a pony visit towards Thajiwas Glacier is optional and payable separately. Return to Srinagar for the night."
      },
      {
        "day": 4,
        "title": "Srinagar to Pahalgam",
        "description": "Drive to Pahalgam along the Lidder River valley. Visit Aru Valley, Betaab Valley and Chandanwari, subject to road conditions and local transport arrangements. Dinner and overnight stay in Pahalgam."
      },
      {
        "day": 5,
        "title": "Pahalgam to Srinagar; City Sightseeing",
        "description": "Return to Srinagar and visit Nishat Bagh, Shalimar Bagh and Hazratbal Mosque. Enjoy views around Dal Lake, with a stop associated with Shankaracharya Temple when time permits. Check into the houseboat and take a one-hour Shikara ride on Dal Lake. Dinner and overnight stay on the houseboat."
      },
      {
        "day": 6,
        "title": "Srinagar to Jammu; Return to Delhi",
        "description": "Check out and travel back from Srinagar to Jammu. Board the overnight return bus for Delhi."
      }
    ],
    "inclusions": [
      "Delhi–Jammu–Delhi Volvo bus transfers",
      "Local transport and sightseeing as described",
      "Five nights of accommodation: three Srinagar hotel nights, one Pahalgam hotel night and one houseboat night",
      "Ten meals: five breakfasts and five dinners",
      "One-hour Shikara ride",
      "Trip coordinator",
      "Pahalgam union taxi for Aru Valley, Betaab Valley and Chandanwari",
      "Driver allowance, tolls and parking"
    ],
    "exclusions": [
      "GST as applicable",
      "Sightseeing entry fees and Gondola tickets",
      "Additional snow-chain or four-wheel-drive vehicles if required by heavy snowfall",
      "Airport pickup or drop",
      "Early hotel check-in",
      "Travel insurance and personal spending such as tips, porterage and laundry",
      "Lunch and meals not specified in inclusions",
      "Airfare, rail fare or other transport beyond listed transfers",
      "Additional accommodation, food and travel costs due to delays, cancellations, roadblocks or natural disruptions"
    ],
    "departures": [],
    "festiveInclusions": [],
    "festiveExclusions": [],
    "notes": [
      "Festive departure dates are not yet confirmed. Contact ExploreYatri for a seasonal itinerary and available travel dates.",
      "Gondola, sledging and other snow activities are optional and charged separately.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary."
    ]
  },
  {
    "slug": "tirthan-jibhi-raghupur-shoja",
    "title": "Tirthan Valley Getaway – Jibhi, Raghupur Fort & Shoja",
    "shortTitle": "Tirthan, Jibhi & Shoja",
    "region": "Himachal Pradesh",
    "category": "Nature & Trekking",
    "duration": "2 Nights / 3 Days",
    "summary": "Escape to the peaceful landscapes of Tirthan Valley with riverside stays, forest walks, waterfalls and mountain viewpoints. Visit Gushaini, Chhoie Waterfall, Jalori Pass, Raghupur Fort, Shoja and charming Jibhi.",
    "transitNote": "Day 0 overnight departure from Delhi; Day 3 evening return departure, with Delhi arrival the following morning.",
    "image": "/images/festive/jibhi-christmas.webp",
    "imageAlt": "Jibhi-inspired riverside timber cottage and footbridge with Christmas lights among snowy deodar trees",
    "highlights": [
      "Riverside stay in Gushaini/Tirthan",
      "Chhoie Waterfall trek",
      "Jalori Pass and 360-degree viewpoints",
      "Raghupur Fort trek",
      "Shoja scenery",
      "Jibhi Waterfall and Mini Thailand",
      "Evening bonfire with light music"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Overnight Transfer to Tirthan",
        "description": "Meet the group at the notified Delhi pickup point for the briefing. Travel overnight towards Tirthan Valley."
      },
      {
        "day": 1,
        "title": "Gushaini & Chhoie Waterfall",
        "description": "Arrive in Gushaini and check in at the riverside accommodation. Relax before setting out on a guided walk to Chhoie Waterfall. Spend time by the waterfall and return to the stay. Enjoy an evening bonfire and light music, followed by dinner."
      },
      {
        "day": 2,
        "title": "Jalori Pass, Raghupur Fort & Shoja",
        "description": "Travel to Jalori Pass for views of the Himalayan landscape. Trek towards Raghupur Fort and nearby viewpoints. Explore the scenic surroundings of Shoja on the return journey. Return to the accommodation for dinner and the overnight stay."
      },
      {
        "day": 3,
        "title": "Jibhi Sightseeing & Departure",
        "description": "After breakfast, check out and visit Jibhi Waterfall and Mini Thailand. Explore the village cafés or riverside surroundings as time allows. Start the return journey in the evening; arrive back the following morning."
      },
      {
        "day": 4,
        "title": "Delhi Arrival",
        "description": "Arrive in Delhi the morning after the return overnight drive; trip concludes."
      }
    ],
    "inclusions": [
      "Bus, tourist traveller or taxi transfers as per the package",
      "Two nights at a riverside accommodation",
      "Two breakfasts and two dinners",
      "Raghupur Fort trek and trek guide",
      "Jibhi Waterfall and Mini Thailand visit",
      "Bonfire and light music on one evening",
      "Trip coordinator assistance"
    ],
    "exclusions": [
      "GST as applicable",
      "Extra meals, drinks, tea and snacks",
      "Entry tickets and add-on activities not named in inclusions",
      "Travel insurance",
      "Any service not stated as included",
      "Extra costs due to road disruption, landslides or weather-related changes"
    ],
    "departures": [
      {
        "edition": "christmas",
        "label": "Christmas-period batch",
        "startDate": "2026-12-24",
        "endDate": "2026-12-29",
        "note": "This departure window is six calendar dates while the day plan covers five. The final departure and return schedule needs confirmation; activities are not assigned to specific dates."
      },
      {
        "edition": "christmas",
        "label": "Christmas-period batch",
        "startDate": "2026-12-25",
        "endDate": "2026-12-29"
      },
      {
        "edition": "new-year",
        "label": "New Year-period batch",
        "startDate": "2026-12-31",
        "endDate": "2027-01-04"
      }
    ],
    "festiveInclusions": [],
    "festiveExclusions": [],
    "notes": [
      "The 24–29 December window needs schedule confirmation before booking.",
      "Festive-period dates follow the standard package. A Christmas or New Year party and complimentary gift are not included.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary."
    ]
  },
  {
    "slug": "himachal-mcleodganj-bir-tirthan",
    "title": "Himachal Backpacking – McLeodganj, Bir & Tirthan",
    "shortTitle": "McLeodganj, Bir & Tirthan",
    "region": "Himachal Pradesh",
    "category": "Backpacking & Adventure",
    "duration": "4 Nights / 5 Days",
    "summary": "Discover the monastery town of McLeodganj, the paragliding landscape of Bir Billing and the forests and valleys of Tirthan. This journey brings together Tibetan culture, scenic cafés, optional adventure sports and a trek near Jalori Pass.",
    "transitNote": "Day 0 overnight travel from Delhi; Day 5 overnight return, reaching Delhi the following morning.",
    "image": "/images/festive/himachal-new-year.webp",
    "imageAlt": "Snow-dusted Himachal mountain road and a homestay glowing with festive lights among deodar trees",
    "highlights": [
      "Bhagsunag Waterfall and Dalai Lama Monastery",
      "McLeodganj market and cafés",
      "Dharamshala HPCA Cricket Stadium",
      "Baijnath Temple and tea gardens",
      "Bir Billing paragliding zone",
      "Jalori Pass and Serolsar Lake trek",
      "Jibhi Waterfall and Mini Thailand"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Delhi to McLeodganj",
        "description": "Join the group at the departure point and begin the overnight drive to McLeodganj."
      },
      {
        "day": 1,
        "title": "McLeodganj Sightseeing",
        "description": "Check into the accommodation on arrival. Visit Bhagsunag Waterfall, the local market and the Dalai Lama Monastery. Explore nearby cafés, then return for dinner and an overnight stay."
      },
      {
        "day": 2,
        "title": "Dharamshala & Bir",
        "description": "Travel towards Bir with stops at Dharamshala's HPCA Cricket Stadium, Baijnath Temple and the tea gardens. Reach Bir in the evening and check in. Enjoy the planned bonfire/light music and overnight stay."
      },
      {
        "day": 3,
        "title": "Bir Billing & Transfer to Tirthan",
        "description": "Spend time at the Bir Billing paragliding area; flying is optional and separately chargeable. Continue to Tirthan Valley and settle in for dinner and overnight stay."
      },
      {
        "day": 4,
        "title": "Jalori Pass & Serolsar Lake",
        "description": "Drive to Jalori Pass and enjoy mountain viewpoints. Take the forest trek towards Serolsar Lake, subject to trail access and weather. Return to Tirthan for dinner and overnight stay."
      },
      {
        "day": 5,
        "title": "Jibhi & Return Journey",
        "description": "Check out and visit Jibhi Waterfall and Mini Thailand. Explore Jibhi cafés if time permits. Start the overnight journey to Delhi, arriving the next morning."
      }
    ],
    "inclusions": [
      "Four nights of accommodation: one in McLeodganj, one in Bir and two in Tirthan",
      "Four breakfasts and four dinners",
      "Sightseeing mentioned in the itinerary",
      "Trip coordinator",
      "Driver allowance, parking and tolls",
      "Travel support during the tour"
    ],
    "exclusions": [
      "GST as applicable",
      "Paragliding and other paid adventure experiences",
      "Extra food, drinks and snacks",
      "Sightseeing tickets and optional activities",
      "Travel insurance",
      "Any service not listed in inclusions",
      "Extra expenses from weather, road issues or other unforeseen circumstances"
    ],
    "departures": [],
    "festiveInclusions": [],
    "festiveExclusions": [],
    "notes": [
      "Festive departure dates are not yet confirmed. Contact ExploreYatri for a seasonal itinerary and available travel dates.",
      "Paragliding is optional, payable separately and dependent on flying conditions.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary."
    ]
  },
  {
    "slug": "mcleodganj-triund-camping",
    "title": "McLeodganj & Triund Trek with Camping",
    "shortTitle": "McLeodganj & Triund Camping",
    "region": "Himachal Pradesh",
    "category": "Trekking & Camping",
    "duration": "2 Nights / 3 Days",
    "summary": "Explore McLeodganj before setting out on the Triund trek overlooking the Dhauladhar range. Combine waterfall visits, Tibetan culture and the experience of camping in the mountains, subject to permitted campsite access and weather.",
    "transitNote": "Day 0 overnight travel from Delhi; return travel after Day 3 with arrival in Delhi on Day 4 morning.",
    "image": "/images/festive/mcleodganj-christmas.webp",
    "imageAlt": "Glowing trekking tents and a lit Christmas tree on a snowy Triund-inspired ridge beneath the Dhauladhar range",
    "highlights": [
      "Bhagsunag Waterfall",
      "McLeodganj market and monastery",
      "Guided Triund trek",
      "Panoramic Dhauladhar views",
      "Overnight campsite experience at Triund, subject to local regulations",
      "Dalai Lama Monastery and Dharamshala sightseeing"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Overnight Journey to McLeodganj",
        "description": "Meet at the designated Delhi pickup point and board the overnight transport."
      },
      {
        "day": 1,
        "title": "McLeodganj Local Exploration",
        "description": "Arrive in Dharamshala and transfer to McLeodganj. Check in, freshen up and visit Bhagsunag Waterfall, McLeodganj market and a monastery. Enjoy dinner and overnight stay in a hotel."
      },
      {
        "day": 2,
        "title": "Guided Triund Trek & Camping",
        "description": "After breakfast, prepare your trekking essentials and start the trek with a guide. Take in views across the Dhauladhar range en route to Triund. Camp overnight at the designated permitted site if local rules and conditions allow. Dinner at the campsite."
      },
      {
        "day": 3,
        "title": "Descent, Dharamshala & Departure",
        "description": "Enjoy breakfast and trek back down towards McLeodganj. Visit the Dalai Lama Monastery, Dharamshala Stadium or nearby tea gardens if time permits. Begin the return journey to Delhi or Chandigarh."
      },
      {
        "day": 4,
        "title": "Return Arrival",
        "description": "Reach the return city in the morning and conclude the trip."
      }
    ],
    "inclusions": [
      "Delhi-to-Delhi road transport by bus or traveller (for the Delhi departure option)",
      "One night in a McLeodganj hotel",
      "One night in a Triund campsite, subject to permission",
      "Four meals: Day 1 dinner, Day 2 breakfast and dinner, Day 3 breakfast",
      "Guided Triund trek",
      "Bonfire if weather and regulations permit",
      "Trip coordinator"
    ],
    "exclusions": [
      "GST as applicable",
      "Extra meals, tea, drinks and snacks",
      "Sightseeing tickets and paid add-on activities",
      "Forest entry fees",
      "Travel insurance",
      "Any service not listed in inclusions",
      "Additional charges arising from roadblocks, landslides or other disruptions"
    ],
    "departures": [
      {
        "edition": "christmas",
        "label": "Christmas-period batch",
        "startDate": "2026-12-24",
        "endDate": "2026-12-29",
        "note": "This departure window is six calendar dates while the day plan covers five. The final departure and return schedule needs confirmation; activities are not assigned to specific dates."
      },
      {
        "edition": "christmas",
        "label": "Christmas-period batch",
        "startDate": "2026-12-25",
        "endDate": "2026-12-29"
      },
      {
        "edition": "new-year",
        "label": "New Year-period batch",
        "startDate": "2026-12-31",
        "endDate": "2027-01-04"
      }
    ],
    "festiveInclusions": [],
    "festiveExclusions": [],
    "notes": [
      "The 24–29 December window needs schedule confirmation before booking.",
      "Triund camping depends on permitted campsite access, weather and local regulations.",
      "Festive-period batches follow the standard package. No dedicated festive party is included.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary."
    ]
  },
  {
    "slug": "mcleodganj-bir-billing-escape",
    "title": "McLeodganj & Bir Billing Escape",
    "shortTitle": "McLeodganj & Bir Billing",
    "region": "Himachal Pradesh",
    "category": "Backpacking & Adventure",
    "duration": "2 Nights / 3 Days",
    "summary": "Experience the lively cafés and monasteries of McLeodganj before heading to Bir Billing, one of Himachal's well-known paragliding destinations. The trip also features Dharamshala, Palampur tea gardens and Baijnath Temple.",
    "transitNote": "Day 0 overnight departure; Day 3 evening return departure; arrival in Delhi/Chandigarh on Day 4 morning.",
    "image": "/images/festive/bir-new-year.webp",
    "imageAlt": "Warm festive lights on a Bir-inspired cafe terrace overlooking the Kangra valley and Dhauladhar mountains",
    "highlights": [
      "Bhagsunag Waterfall",
      "McLeodganj flea market and Dalai Lama Monastery",
      "HPCA Cricket Stadium in Dharamshala",
      "Palampur tea gardens",
      "Baijnath Temple",
      "Bir Billing paragliding take-off area and cafés"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Overnight Departure",
        "description": "Board the scheduled transport from Delhi or Chandigarh. Travel overnight towards McLeodganj."
      },
      {
        "day": 1,
        "title": "Explore McLeodganj",
        "description": "Check in and freshen up on arrival. Visit the local flea market, Bhagsunag Waterfall and Dalai Lama Monastery. Enjoy the café scene before dinner and overnight stay."
      },
      {
        "day": 2,
        "title": "Dharamshala to Bir",
        "description": "Travel towards Bir with stops at HPCA Stadium, Palampur tea gardens and Baijnath Temple. Check in at the Bir campsite/accommodation. Enjoy an evening bonfire with light music and dinner."
      },
      {
        "day": 3,
        "title": "Bir Billing Adventure & Departure",
        "description": "Explore the Billing take-off area and Bir's surroundings. Optional tandem paragliding may be booked at an extra cost, subject to weather and availability. Visit cafés and begin the return journey in the evening."
      },
      {
        "day": 4,
        "title": "Arrival at Return City",
        "description": "Reach Delhi or Chandigarh in the morning and conclude the tour."
      }
    ],
    "inclusions": [
      "One hotel night in McLeodganj and one camp night in Bir",
      "Four meals: two breakfasts and two dinners",
      "Road transport to and from the selected departure city",
      "McLeodganj and Dharamshala sightseeing",
      "Bir Billing sightseeing",
      "Permits described in the itinerary"
    ],
    "exclusions": [
      "Paragliding charges",
      "Food and beverages beyond included meals",
      "Paid viewpoint or attraction entry tickets",
      "Any additional service not listed as included",
      "Additional expenses caused by natural events or unavoidable disruptions"
    ],
    "departures": [
      {
        "edition": "christmas",
        "label": "Christmas Special",
        "startDate": "2026-12-24",
        "endDate": "2026-12-28",
        "note": "Festive dates differ from an earlier regular-batch calendar. Confirm this departure window with ExploreYatri before booking."
      },
      {
        "edition": "new-year",
        "label": "New Year Special",
        "startDate": "2026-12-30",
        "endDate": "2027-01-03",
        "note": "Festive dates differ from an earlier regular-batch calendar. Confirm this departure window with ExploreYatri before booking."
      }
    ],
    "festiveInclusions": [
      "AC bus, traveller or taxi transport.",
      "One hotel night in McLeodganj and one camp night in Bir.",
      "Two breakfasts and two dinners.",
      "Trip captain; bonfire and music if weather permits.",
      "Festive celebration and a surprise gift are planned for the dedicated festive edition; confirm arrangements with ExploreYatri for your selected departure."
    ],
    "festiveExclusions": [
      "5% GST.",
      "Optional paragliding.",
      "Special snow transport, extra food and travel insurance."
    ],
    "notes": [
      "Paragliding charges are excluded and flying depends on weather and availability.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary."
    ]
  },
  {
    "slug": "kashmir-valley-experience",
    "title": "Kashmir Valley Experience – Srinagar, Gulmarg, Pahalgam & Sonamarg",
    "shortTitle": "Kashmir Valley Experience",
    "region": "Kashmir",
    "category": "Scenic Holiday",
    "duration": "5 Nights / 6 Days",
    "summary": "See Kashmir's signature valleys, gardens and alpine scenery in six days. Enjoy a Dal Lake houseboat and Shikara ride, visit Gulmarg's Gondola area, discover the beauty of Pahalgam and take a scenic excursion to Sonamarg.",
    "transitNote": "Srinagar-to-Srinagar land package. Airport pickup and drop are not part of the package inclusions.",
    "image": "/images/festive/gulmarg-christmas.webp",
    "imageAlt": "Snowy Gulmarg-inspired pine meadow with a warmly lit festive lodge and distant mountain gondola",
    "highlights": [
      "Dal Lake houseboat and one-hour Shikara ride",
      "Nishat Bagh and Shalimar Bagh",
      "Gulmarg Gondola first phase",
      "Pahalgam, Aru Valley, Betaab Valley and Chandanwari",
      "Sonamarg excursion",
      "Kashmir's mountain views and local bazaars"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Srinagar Arrival, Mughal Gardens & Shikara",
        "description": "Meet at the confirmed Srinagar assembly point and check in to the houseboat. Visit Nishat Bagh and Shalimar Bagh as part of the local sightseeing plan. Enjoy a one-hour Shikara ride on Dal Lake. Dinner and overnight stay in the houseboat."
      },
      {
        "day": 2,
        "title": "Gulmarg & Gondola",
        "description": "After breakfast, drive to Gulmarg and take the first-phase Gondola ride towards Kongdori, subject to operation. Spend time enjoying the alpine scenery. Dinner and overnight stay in Gulmarg."
      },
      {
        "day": 3,
        "title": "Gulmarg to Pahalgam",
        "description": "Drive towards Pahalgam, known for its valley landscapes. Check in, explore the local market and enjoy leisure time. Dinner and overnight stay in Pahalgam."
      },
      {
        "day": 4,
        "title": "Pahalgam Sightseeing & Srinagar",
        "description": "Visit Aru Valley, Betaab Valley and Chandanwari, subject to seasonal and road conditions. Travel back to Srinagar and check in at the hotel. Dinner and overnight stay in Srinagar."
      },
      {
        "day": 5,
        "title": "Sonamarg Day Excursion",
        "description": "Drive to Sonamarg and spend time amidst its meadows and mountain scenery. Return to Srinagar for dinner and overnight stay."
      },
      {
        "day": 6,
        "title": "Departure from Srinagar",
        "description": "Check out and conclude the tour at the designated Srinagar drop-off point."
      }
    ],
    "inclusions": [
      "Local sightseeing transport by tempo traveller",
      "Shared accommodation across five nights",
      "Ten meals according to the breakfast-and-dinner plan",
      "Trip coordinator",
      "Garden entrance tickets",
      "One-hour Shikara ride on Dal Lake",
      "Gulmarg Gondola first-phase ticket",
      "Local cab for Aru Valley, Betaab Valley and Chandanwari, subject to access",
      "Route permits, driver allowance, tolls and parking, and listed taxes"
    ],
    "exclusions": [
      "GST as applicable",
      "Meals and drinks not included in the meal plan",
      "Airport pickup and drop",
      "Pony rides and paid adventure activities not included above",
      "Personal expenses such as tips, monument charges where not included, photography fees and laundry",
      "Any unlisted services",
      "Additional expenses due to natural disruptions or forced circumstances"
    ],
    "departures": [],
    "festiveInclusions": [],
    "festiveExclusions": [],
    "notes": [
      "Festive departure dates are not yet confirmed. Contact ExploreYatri for a seasonal itinerary and available travel dates.",
      "This is a Srinagar-to-Srinagar land package; airport transfers are extra.",
      "The first-phase Gondola ticket is included, subject to operation and access.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary."
    ]
  },
  {
    "slug": "manali-kasol-solang-adventure",
    "title": "Manali & Kasol – Solang Valley Adventure",
    "shortTitle": "Manali, Sissu & Kasol",
    "region": "Himachal Pradesh",
    "category": "Weekend Backpacking",
    "duration": "2 Nights / 3 Days",
    "summary": "Combine Manali's mountain-town charm with Solang Valley's winter scenery and the laid-back atmosphere of Kasol. Visit Hadimba Temple, explore local cafés and travel towards Atal Tunnel, Sissu and the sacred hot springs of Manikaran.",
    "transitNote": "Day 0 overnight departure from Delhi/Chandigarh; Day 3 evening return journey; arrival back on Day 4 morning.",
    "image": "/images/festive/kasol-new-year.webp",
    "imageAlt": "Kasol-inspired riverside cafe with holiday lights beside the Parvati River and winter mountains",
    "highlights": [
      "Hadimba Devi Temple and Van Vihar",
      "Manali Mall Road and Club House",
      "Solang Valley snow landscapes",
      "Atal Tunnel and Sissu, subject to accessibility",
      "Kasol market",
      "Manikaran Sahib Gurudwara and hot springs"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Overnight Departure for Manali",
        "description": "Meet at the notified departure point in Delhi or Chandigarh. Start the overnight road journey to Manali."
      },
      {
        "day": 1,
        "title": "Manali Local Sightseeing",
        "description": "Reach Manali and check into the hotel. Visit Hadimba Devi Temple, Van Vihar, Club House and Mall Road as time permits. Dinner and overnight stay in Manali."
      },
      {
        "day": 2,
        "title": "Solang Valley, Atal Tunnel & Sissu",
        "description": "After breakfast, visit Solang Valley for mountain views. Skiing, zorbing, ATV rides and other activities are optional and chargeable. Continue to Atal Tunnel and Sissu only if the road remains open and conditions permit. Return to the hotel for dinner and overnight stay."
      },
      {
        "day": 3,
        "title": "Kasol, Manikaran & Departure",
        "description": "After breakfast and check-out, drive towards Kasol and Manikaran. Visit Manikaran Sahib Gurudwara and its hot springs, and explore Kasol's market. Depart for the return city in the evening."
      },
      {
        "day": 4,
        "title": "Arrival & Tour End",
        "description": "Arrive back in Delhi or Chandigarh in the morning and conclude the trip."
      }
    ],
    "inclusions": [
      "Delhi/Chandigarh return transport by bus or traveller according to departure option",
      "Two nights of hotel accommodation in Manali",
      "Four meals: two breakfasts and two dinners",
      "Sightseeing as per itinerary",
      "Trip coordinator",
      "Travel support during the journey"
    ],
    "exclusions": [
      "GST as applicable",
      "Extra meals, beverages, snacks and tea",
      "Optional activity tickets and sightseeing fees not listed as included",
      "Photography/videography fees",
      "Travel insurance",
      "Any service not in inclusions",
      "Extra costs related to adverse weather, road conditions, landslides or other disruptions"
    ],
    "departures": [
      {
        "edition": "christmas",
        "label": "Christmas Special",
        "startDate": "2026-12-24",
        "endDate": "2026-12-28"
      },
      {
        "edition": "new-year",
        "label": "New Year Special",
        "startDate": "2026-12-30",
        "endDate": "2027-01-03"
      }
    ],
    "festiveInclusions": [
      "Overnight road transport to Manali and local traveller/cab transfers.",
      "Two hotel nights in Manali, two breakfasts and two dinners.",
      "Bonfire and music if weather permits.",
      "Festive celebration and a surprise gift are planned for the dedicated festive edition; confirm arrangements with ExploreYatri for your selected departure."
    ],
    "festiveExclusions": [
      "5% GST.",
      "Snow-chain or 4x4 transport.",
      "Additional snow adventures and activity tickets."
    ],
    "notes": [
      "Atal Tunnel and Sissu are visited only when road and weather conditions permit.",
      "Skiing, zorbing, ATV rides and other snow activities are optional at extra cost.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary."
    ]
  },
  {
    "slug": "jaisalmer-desert-golden-city",
    "title": "Jaisalmer Desert Safari & Golden City Experience",
    "shortTitle": "Jaisalmer Desert Safari",
    "region": "Rajasthan",
    "category": "Desert Adventure",
    "duration": "2 Nights / 3 Days",
    "summary": "Discover the golden dunes, beautiful sandstone architecture and desert traditions of Jaisalmer, with camp nights at Sam Sand Dunes, jeep and camel safaris, folk music, and a historic city tour.",
    "transitNote": "Day 0 overnight departure; Days 1-3 destination itinerary; Day 4 morning arrival in Delhi.",
    "image": "/images/festive/jaisalmer-new-year.webp",
    "imageAlt": "Lantern-lit Rajasthan desert camp with festive dining, golden dunes and a distant camel at twilight",
    "highlights": [
      "Sam Sand Dunes desert camping in Swiss tents",
      "Jeep safari and camel safari",
      "Desert sunset, bonfire and cultural/DJ evening",
      "Tanot Mata Temple and Longewala War Memorial",
      "Kuldhara Village and Bada Bagh",
      "Jaisalmer Fort, Patwon Ki Haveli and Gadisar Lake"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Delhi to Jaisalmer – Overnight Journey",
        "description": "Meet at the confirmed Delhi pickup point in the evening. Begin the overnight road journey to Jaisalmer."
      },
      {
        "day": 1,
        "title": "Sam Sand Dunes, Jeep Safari and Desert Evening",
        "description": "Arrive in Jaisalmer and check in at the desert campsite near Sam Sand Dunes. Relax before an evening jeep safari through the dunes and enjoy the sunset. Return for a traditional welcome, snacks, cultural folk performance, bonfire/DJ programme and dinner."
      },
      {
        "day": 2,
        "title": "Camel Safari, Tanot, Longewala and Kuldhara",
        "description": "Begin the day with a sunrise camel safari and return for breakfast. Visit Tanot Mata Temple and Longewala, associated with the 1971 war. Explore Kuldhara Village and Bada Bagh, then return to the camp for dinner."
      },
      {
        "day": 3,
        "title": "Jaisalmer Fort and Gadisar Lake; Return Journey",
        "description": "Check out from the camp after breakfast. Explore Jaisalmer Fort, Patwon Ki Haveli, Gadisar Lake and local markets. Depart for Delhi in the evening for an overnight road journey."
      },
      {
        "day": 4,
        "title": "Arrival in Delhi",
        "description": "Arrive in Delhi in the morning; trip concludes."
      }
    ],
    "inclusions": [
      "Comfortable air-conditioned road transport",
      "2 nights in Swiss-style desert tents at Sam Sand Dunes",
      "2 breakfasts, 2 dinners and 2 evening snacks",
      "Camel safari and jeep safari",
      "Jaisalmer local sightseeing as listed",
      "Bonfire, Rajasthani cultural programme and DJ evening",
      "Trip coordinator support"
    ],
    "exclusions": [
      "Applicable GST",
      "Monument entry fees",
      "Personal spending, photography charges and travel insurance",
      "Medical costs apart from any basic first aid",
      "Unplanned costs arising from weather, road closures or other disruptions"
    ],
    "departures": [
      {
        "edition": "christmas",
        "label": "Christmas Special",
        "startDate": "2026-12-24",
        "endDate": "2026-12-28"
      },
      {
        "edition": "new-year",
        "label": "New Year Special",
        "startDate": "2026-12-30",
        "endDate": "2027-01-03"
      }
    ],
    "festiveInclusions": [
      "Christmas edition meal plan: two breakfasts, one lunch, two dinners and two evening snacks; reconfirm the additional lunch.",
      "New Year edition meal plan: two breakfasts, two dinners and two evening snacks.",
      "Festive celebration and a surprise gift are planned for the dedicated festive edition; confirm arrangements with ExploreYatri for your selected departure."
    ],
    "festiveExclusions": [
      "5% GST.",
      "Monument entry fees and personal expenses."
    ],
    "notes": [
      "Christmas and New Year editions have different meal plans. Confirm your selected edition in the final quote.",
      "Safari timings, cultural programmes and routes may change with local conditions."
    ]
  },
  {
    "slug": "chopta-tungnath-chandrashila-festive",
    "title": "Chopta, Tungnath & Chandrashila Trek",
    "shortTitle": "Chopta, Tungnath & Chandrashila",
    "region": "Uttarakhand",
    "category": "Trekking",
    "duration": "2 Nights / 3 Days",
    "summary": "An alpine adventure through the Garhwal Himalayas featuring Chopta’s scenic camps, the Tungnath temple trail, Chandrashila peak and the forest-backed Deoria Tal lake.",
    "transitNote": "Day 0 evening departure from Delhi; trekking and sightseeing Days 1-3; Day 4 Delhi arrival.",
    "image": "/images/festive/chopta-christmas.webp",
    "imageAlt": "Snowy Chopta-inspired forest campsite with warm holiday lights and Garhwal Himalayan peaks",
    "highlights": [
      "Devprayag confluence and Dhari Devi Temple",
      "Chopta alpine campsite",
      "Guided Tungnath and Chandrashila trek",
      "Deoria Tal lake hike",
      "Bonfire and music (weather permitting)",
      "Optional Rishikesh evening stop if time allows"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Delhi to Chopta",
        "description": "Evening assembly in Delhi and departure on an overnight road journey."
      },
      {
        "day": 1,
        "title": "Devprayag, Dhari Devi Temple and Chopta",
        "description": "Reach Devprayag, where the Bhagirathi and Alaknanda rivers meet. Visit Dhari Devi Temple en route to Chopta. Check in at the campsite and enjoy dinner with an optional weather-permitted bonfire."
      },
      {
        "day": 2,
        "title": "Tungnath and Chandrashila Trek",
        "description": "After breakfast, travel to the trailhead and begin the guided Tungnath trek. If trail, weather and access conditions permit, continue towards Chandrashila summit. Return to Chopta for dinner and overnight camping."
      },
      {
        "day": 3,
        "title": "Deoria Tal Trek and Return Journey",
        "description": "Drive to Sari Village and trek towards Deoria Tal Lake, then return to Sari. Depart for Delhi after lunch; optional stop in Rishikesh if time allows."
      },
      {
        "day": 4,
        "title": "Delhi Arrival",
        "description": "Arrive in Delhi the following morning."
      }
    ],
    "inclusions": [
      "AC traveller transportation",
      "2 nights in Swiss-style Chopta camps with attached washrooms",
      "2 breakfasts and 2 dinners",
      "Guided Tungnath and Chandrashila trek",
      "Deoria Tal hike",
      "Bonfire/light music, if weather allows",
      "Trek certificate and trip-coordination support"
    ],
    "exclusions": [
      "Applicable GST",
      "Additional snacks, tea, drinks and meals",
      "Extra sightseeing or adventure tickets",
      "Special 4x4 or snow-chain transport if heavy snowfall requires it",
      "Travel insurance and personal expenses",
      "Extra costs due to road restrictions or adverse weather"
    ],
    "departures": [
      {
        "edition": "christmas",
        "label": "Christmas Special",
        "startDate": "2026-12-24",
        "endDate": "2026-12-28"
      },
      {
        "edition": "new-year",
        "label": "New Year Special",
        "startDate": "2026-12-30",
        "endDate": "2027-01-03"
      }
    ],
    "festiveInclusions": [
      "Festive celebration and a surprise gift are planned for the dedicated festive edition; confirm arrangements with ExploreYatri for your selected departure."
    ],
    "festiveExclusions": [
      "5% GST.",
      "Special winter vehicle charges."
    ],
    "notes": [
      "Tungnath and Chandrashila access can be restricted by snow. The trek and summit attempt depend on safe trail conditions.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary."
    ]
  },
  {
    "slug": "spiti-winter-chitkul-kaza-kalpa",
    "title": "Spiti Valley Winter Expedition – Chitkul, Kaza & Kalpa",
    "shortTitle": "Spiti Valley Winter Expedition",
    "region": "Himachal Pradesh",
    "category": "Winter Road Expedition",
    "duration": "6 Nights / 7 Days",
    "summary": "Explore the remote winter landscapes of Kinnaur and Spiti through Chitkul, Nako, Tabo, Kaza, Langza, Komic, Hikkim and Kalpa, with monasteries and dramatic high-altitude scenery.",
    "transitNote": "Day 0 overnight departure from Delhi through Day 8 arrival: nine calendar dates including transit.",
    "image": "/images/festive/spiti-new-year.webp",
    "imageAlt": "Winter Spiti-inspired village with whitewashed flat-roof homes, subtle festive lights and stark snowy mountains",
    "highlights": [
      "Chitkul and Kinnaur Gate",
      "Khab Sangam, Nako Lake and village",
      "Tabo and Dhankar monasteries",
      "Hikkim post office, Komic and Langza",
      "Key Monastery, Kibber and Chicham Bridge",
      "Gue Monastery and Kalpa"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Delhi to Shimla – Overnight Drive",
        "description": "Meet at the designated pickup point and travel overnight from Delhi to Shimla."
      },
      {
        "day": 1,
        "title": "Shimla to Chitkul / Sangla",
        "description": "Transfer to a local traveller vehicle, pass Kinnaur Gate and scenic Sutlej/Baspa valley viewpoints. Reach Chitkul/Sangla for dinner and an overnight stay."
      },
      {
        "day": 2,
        "title": "Chitkul to Nako via Khab Sangam",
        "description": "Explore Chitkul and Mathi Devi Temple; enjoy the Baspa River views. Travel to Nako via Khab Sangam, the confluence of the Sutlej and Spiti rivers. Explore Nako village and monastery; Nako Lake may be frozen in winter."
      },
      {
        "day": 3,
        "title": "Nako, Tabo and Dhankar to Kaza",
        "description": "Visit Tabo monastery and cave area. Continue towards Kaza via Dhankar Monastery and Lingti waterfall viewpoint (subject to road access). Dinner and overnight stay in Kaza."
      },
      {
        "day": 4,
        "title": "Hikkim, Komic and Langza Circuit",
        "description": "Visit Hikkim, Komic and Langza subject to passability of winter roads. See the mountain views and villages before returning to Kaza for the night."
      },
      {
        "day": 5,
        "title": "Key Monastery, Kibber and Chicham Bridge",
        "description": "Explore Key Monastery, Kibber village and Chicham Bridge when accessible. Return to Kaza for dinner and overnight stay."
      },
      {
        "day": 6,
        "title": "Kaza to Kalpa via Gue Monastery",
        "description": "Travel back towards Kinnaur and visit Gue Monastery en route if accessible. Reach Kalpa for dinner and an overnight stay."
      },
      {
        "day": 7,
        "title": "Kalpa, Shimla and Delhi Return Journey",
        "description": "Enjoy Kalpa viewpoints and depart towards Shimla. Board the overnight vehicle for Delhi."
      },
      {
        "day": 8,
        "title": "Delhi Arrival",
        "description": "Morning arrival in Delhi."
      }
    ],
    "inclusions": [
      "Delhi-Shimla return Volvo bus tickets",
      "Local traveller transport for the Spiti circuit",
      "6 nights: 1 Chitkul/Sangla, 1 Nako, 3 Kaza and 1 Kalpa",
      "6 breakfasts and 6 dinners, subject to the confirmed meal plan",
      "Trip lead and necessary permits listed in the itinerary",
      "First aid, emergency oxygen cylinder, pulse oximeter and mechanical support",
      "Trip assistance"
    ],
    "exclusions": [
      "Applicable GST",
      "Other meals, drinks, snacks and personal expenses",
      "Special snow-chain or 4x4 vehicle if required",
      "Any extra admission/activities and travel insurance",
      "Unexpected costs due to road blockages, adverse weather or landslides"
    ],
    "departures": [
      {
        "edition": "christmas",
        "label": "Christmas Special",
        "startDate": "2026-12-19",
        "endDate": "2026-12-27"
      },
      {
        "edition": "new-year",
        "label": "New Year Special",
        "startDate": "2026-12-25",
        "endDate": "2027-01-02"
      }
    ],
    "festiveInclusions": [
      "Festive celebration and a surprise gift are planned for the dedicated festive edition; confirm arrangements with ExploreYatri for your selected departure."
    ],
    "festiveExclusions": [
      "5% GST.",
      "Extra winter transport costs."
    ],
    "notes": [
      "This is a high-altitude winter expedition. Confirm route viability and the acclimatisation plan with ExploreYatri before booking.",
      "Village visits and the precise route depend on winter road access.",
      "Six breakfasts and six dinners are planned; confirm meal timing in your final itinerary.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary."
    ]
  },
  {
    "slug": "auli-snow-skiing-escape",
    "title": "Auli Snow & Skiing Escape",
    "shortTitle": "Auli Snow & Skiing Escape",
    "region": "Uttarakhand",
    "category": "Snow Adventure",
    "duration": "2 Nights / 3 Days",
    "summary": "Experience a winter escape to Lower Auli and Joshimath, with snow viewpoints, an Auli chairlift option, Gorson Bugyal walk and a return via Rishikesh.",
    "transitNote": "Day 0 overnight departure; Days 1-3 in Uttarakhand; Day 4 morning Delhi arrival.",
    "image": "/images/festive/auli-new-year.webp",
    "imageAlt": "Auli-inspired snowy ski meadow and Himalayan peaks beside a lodge with warm holiday lights",
    "highlights": [
      "Devprayag river confluence",
      "Lower Auli/Joshimath stay",
      "Auli chairlift and snow slopes",
      "Optional ski activities",
      "Guided Gorson Bugyal trek if conditions permit",
      "Narsingh Temple and Rishikesh stop"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Delhi to Auli – Overnight Journey",
        "description": "Depart from Delhi in the evening by road."
      },
      {
        "day": 1,
        "title": "Devprayag to Lower Auli / Joshimath",
        "description": "Visit the confluence at Devprayag, take a break near Srinagar, then proceed to Joshimath/Lower Auli. Check in, enjoy snacks and a bonfire/music session if possible, followed by dinner."
      },
      {
        "day": 2,
        "title": "Auli Chairlift, Snow Activities and Gorson Bugyal",
        "description": "Travel to Auli after breakfast. Choose the chairlift or walk towards the artificial lake; skiing is a separate optional activity. Take the guided Gorson Bugyal trek subject to snow and weather conditions; return for dinner and overnight stay."
      },
      {
        "day": 3,
        "title": "Joshimath, Narsingh Temple and Return",
        "description": "Check out and visit Narsingh Temple in Joshimath. Travel towards Delhi with an optional Rishikesh stop for the market or Ganga Ghat, if time permits."
      },
      {
        "day": 4,
        "title": "Delhi Arrival",
        "description": "Arrive in Delhi in the morning."
      }
    ],
    "inclusions": [
      "AC traveller transport",
      "2 nights in rooms/cottages",
      "2 breakfasts and 2 dinners",
      "Morning and evening tea and snacks (as listed)",
      "Bonfire and light music, subject to conditions",
      "Experienced trekking guide",
      "Trip coordination"
    ],
    "exclusions": [
      "Applicable GST",
      "Additional drinks, snacks and meals",
      "Skiing, chairlift ticket and other extra activity fees unless confirmed separately",
      "4x4 or snow-chain transport if heavy snowfall requires it",
      "Personal expenses, travel insurance and unexpected weather/road costs"
    ],
    "departures": [
      {
        "edition": "christmas",
        "label": "Christmas Special",
        "startDate": "2026-12-24",
        "endDate": "2026-12-28"
      },
      {
        "edition": "new-year",
        "label": "New Year Special",
        "startDate": "2026-12-30",
        "endDate": "2027-01-03"
      }
    ],
    "festiveInclusions": [
      "Festive celebration and a surprise gift are planned for the dedicated festive edition; confirm arrangements with ExploreYatri for your selected departure."
    ],
    "festiveExclusions": [
      "5% GST.",
      "Special snow transport charges."
    ],
    "notes": [
      "Skiing and chairlift tickets are optional at extra cost unless expressly included in your final quote.",
      "Gorson Bugyal trekking depends on snow, weather and safe trail access.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary."
    ]
  },
  {
    "slug": "chopta-tungnath-auli-snow",
    "title": "Chopta, Tungnath & Auli Snow Adventure",
    "shortTitle": "Chopta, Tungnath & Auli",
    "region": "Uttarakhand",
    "category": "Trekking + Snow Adventure",
    "duration": "3 Nights / 4 Days",
    "summary": "Combine Chopta’s famous Tungnath–Chandrashila trek and Deoria Tal with a scenic stay in Auli/Joshimath and an optional skiing or chairlift experience.",
    "transitNote": "Day 0 overnight departure and Day 5 morning Delhi return are additional transit dates.",
    "image": "/images/festive/chopta-auli-new-year.webp",
    "imageAlt": "Uttarakhand winter meadow with distant trekkers, snowy Himalayan peaks and a terrace glowing with holiday lights",
    "highlights": [
      "Devprayag and Dhari Devi Temple",
      "Chopta campsite and mountain panoramas",
      "Guided Tungnath–Chandrashila trek",
      "Deoria Tal lake",
      "Auli chairlift viewpoint and optional skiing",
      "Bonfire, mountain stays and Rishikesh stop"
    ],
    "itinerary": [
      {
        "day": 0,
        "title": "Delhi to Chopta",
        "description": "Evening departure from Delhi for the overnight journey."
      },
      {
        "day": 1,
        "title": "Devprayag, Dhari Devi and Chopta",
        "description": "Stop at Devprayag and Dhari Devi Temple en route. Reach Chopta and settle into the camp for dinner."
      },
      {
        "day": 2,
        "title": "Tungnath and Chandrashila Trek",
        "description": "Enjoy breakfast, then begin the guided trek via Tungnath. Continue towards Chandrashila only if weather and route conditions allow. Return to Chopta for dinner and overnight stay."
      },
      {
        "day": 3,
        "title": "Deoria Tal and Transfer to Auli",
        "description": "Drive to Sari Village for the Deoria Tal trek. After the hike and lunch, continue towards Lower Auli/Joshimath for the night."
      },
      {
        "day": 4,
        "title": "Auli Chairlift, Skiing Option and Delhi Departure",
        "description": "After breakfast, visit Auli for the chairlift viewpoint or artificial lake hike. Optional skiing at own expense and subject to conditions. Depart for Delhi later in the day; Rishikesh stop if time permits."
      },
      {
        "day": 5,
        "title": "Delhi Arrival",
        "description": "Arrive in Delhi in the morning."
      }
    ],
    "inclusions": [
      "Comfortable AC traveller transportation",
      "2 nights in Chopta Swiss camps and 1 night in Lower Auli/Joshimath cottages",
      "3 breakfasts and 3 dinners",
      "Trip coordinator and guided trekking as described",
      "Trek certificate",
      "Bonfire and light music if conditions permit",
      "Tolls, taxes and driver allowances"
    ],
    "exclusions": [
      "Applicable GST",
      "Extra meals, drinks and snacks",
      "Extra tickets or skiing/chairlift charges unless expressly added",
      "4x4 and snow-chain transport if required",
      "Travel insurance, personal expenses and weather-related changes"
    ],
    "departures": [
      {
        "edition": "christmas",
        "label": "Christmas Special",
        "startDate": "2026-12-24",
        "endDate": "2026-12-29"
      },
      {
        "edition": "new-year",
        "label": "New Year Special",
        "startDate": "2026-12-30",
        "endDate": "2027-01-04"
      }
    ],
    "festiveInclusions": [
      "Festive celebration and a surprise gift are planned for the dedicated festive edition; confirm arrangements with ExploreYatri for your selected departure."
    ],
    "festiveExclusions": [
      "5% GST.",
      "Winter transport surcharges."
    ],
    "notes": [
      "Tungnath, Chandrashila and Auli activities depend on winter accessibility.",
      "Chairlift tickets and skiing are optional at extra cost unless included in your final quote.",
      "Sightseeing, trekking and road access depend on weather, snow and local permissions. Additional winter transport or changes may be necessary."
    ]
  }
];
