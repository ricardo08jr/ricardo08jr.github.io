type ProjectName = "restaurant" | "kingOfMath" | "loanManager";

export type Project = {
  id: string;
  title: `projects.${ProjectName}.title`;
  description: `projects.${ProjectName}.description`;
  image?: string;
  tech?: string[];
  demo?: string;
  repo?: string;
  video?: string;
  details?: `projects.${ProjectName}.details`;
};


export type Testimonial = {
  id: string;
  name: string;
  role: string;
  text: string;
  avatar?: string;
};

export type EducationItem = {
  title?: string;
  titleKey?: "education.highschool.title" | "education.college.title";
  org: string;
  period: string;
  certificateImage?: string;
  credentialUrl?: string;
  certificateAlt?: string;
  learned?: `education.${"highschool" | "college"}.learned`
    | `cert.${"aws" | "ibm" | "architecture" | "designPattern" | "ood"}.learned`;
};
