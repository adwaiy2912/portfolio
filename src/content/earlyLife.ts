import type { FamilyInfo, SchoolEntry } from "./types";

/**
 * Biographical facts that drive both the infobox and the
 * "Early life and background" article section. Self-disclosed by
 * the subject; cited as `personal` in the references list.
 */
export const family: FamilyInfo = {
  birthDate: "2003-12-29",
  birthPlace: "Karlsruhe, Germany",
  birthPlaceUrl: "https://en.wikipedia.org/wiki/Karlsruhe",
  nationality: "Indian",
  residence: "India",
  hometown: "Kanasi, Uttar Pradesh, India",
  parents: [
    {
      name: "Anupam Kumar Singh",
      url: "https://www.linkedin.com/in/anupamksingh/",
    },
    {
      name: "Rachna Gangwar",
      url: "https://www.linkedin.com/in/rachna-gangwar-8355ab1a/",
    },
  ],
  siblings: "younger of two brothers",
};

export const schools: SchoolEntry[] = [
  {
    name: "Anand Niketan School, Shilaj",
    url: "https://www.anandniketanshilaj.org/",
    city: "Ahmedabad",
    period: "until 4th standard",
  },
  {
    name: "Neerja Modi School",
    url: "https://nmsindia.org/",
    city: "Jaipur",
    period: "4th – 10th standard",
  },
  {
    name: "Delhi Public School, Bopal",
    url: "https://dpsbopal-ahd.edu.in/",
    city: "Ahmedabad",
    period: "11th – 12th standard",
    note: "during the COVID-19 pandemic",
  },
];

/** Activities pursued during school years (not university). */
export const schoolActivities = [
  "football",
  "basketball",
  "chess",
  "Model United Nations conferences",
];
