import type { EducationItem } from "../types";
import designPatterns from "../assets/CourseraDesignPatterns.png";
import objectOrientedDesign from "../assets/CourseraObjectOrientedDesign.png";

const certification: EducationItem[] = [
  {
    title: "AWS Certified Cloud Practitioner (CLF-C02)",
    org: "Amazon Web Services",
    period: "2026",
    learned: "cert.aws.learned",
  },
  {
    title: "Continuous Integration and Continuous Delivery (CI/CD)",
    org: "IBM",
    period: "2026",
    learned: "cert.ibm.learned",
  },
  {
    title: "Software Architecture",
    org: "University of Alberta",
    period: "2026",
    learned: "cert.architecture.learned",
  },
  {
    title: "Design Patterns",
    org: "University of Alberta",
    period: "2026",
    learned: "cert.designPattern.learned",
    certificateImage: designPatterns,
  },
  {
    title: "Object-Oriented Design",
    org: "University of Alberta",
    period: "2026",
    learned: "cert.ood.learned",
    certificateImage: objectOrientedDesign,
  },
];

export default certification;
