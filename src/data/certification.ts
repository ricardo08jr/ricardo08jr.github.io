import type { EducationItem } from "../types";
import awsCloudPractitioner from "../assets/aws-cloud-practitioner.png";
import designPatterns from "../assets/CourseraDesignPatterns.png";
import ibmCiCd from "../assets/CourseraIbmCiCd.png";
import softwareArchitecture from "../assets/CourseraSoftwareArchitecture.png";
import objectOrientedDesign from "../assets/CourseraObjectOrientedDesign.png";

const certification: EducationItem[] = [
  {
    title: "AWS Certified Cloud Practitioner (CLF-C02)",
    org: "Amazon Web Services",
    period: "2026",
    learned: "cert.aws.learned",
    certificateImage: awsCloudPractitioner,
    credentialUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/a30cf1e1ea1d4137a749dee8a828ee32",
  },
  {
    title: "Continuous Integration and Continuous Delivery (CI/CD)",
    org: "IBM",
    period: "2026",
    learned: "cert.ibm.learned",
    certificateImage: ibmCiCd,
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/4V089HNPF85P",
  },
  {
    title: "Software Architecture",
    org: "University of Alberta",
    period: "2026",
    learned: "cert.architecture.learned",
    certificateImage: softwareArchitecture,
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/FX4ZPIOA4FKQ",
  },
  {
    title: "Design Patterns",
    org: "University of Alberta",
    period: "2026",
    learned: "cert.designPattern.learned",
    certificateImage: designPatterns,
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/UBYAXR3MKQ00",
  },
  {
    title: "Object-Oriented Design",
    org: "University of Alberta",
    period: "2026",
    learned: "cert.ood.learned",
    certificateImage: objectOrientedDesign,
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/ELN0H413HNTI",
  },
];

export default certification;
