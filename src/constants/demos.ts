import type { Project } from "@/types";

export type AppDemo = {
  id: string;
  slug: string;
  appFolder: string;
  title: string;
  shortName: string;
  packageId: string;
  summary: string;
  description: string;
  coverImage: string;
  gallery: string[];
  technologies: string[];
  apkPath?: string;
  relatedProjectSlug?: string;
};

export const APP_DEMOS: AppDemo[] = [
  {
    id: "hrms",
    slug: "hrms",
    appFolder: "hrms_android_app",
    title: "Emerald HRMS",
    shortName: "HRMS",
    packageId: "com.emerald.hrms",
    summary:
      "Employee self-service Android app for attendance, leave, expense, and HR admin workflows.",
    description:
      "Production Emerald HRMS Android client with OTP login, role-aware dashboards, attendance, leave types, regularization, payroll configuration, and admin modules for roles, departments, and bands.",
    coverImage: "/images/projects/hrms/hrms-roles.png",
    gallery: [
      "/images/projects/hrms/hrms-roles.png",
      "/images/projects/hrms/hrms-departments.png",
      "/images/projects/hrms/hrms-bands.png",
      "/images/projects/hrms/hrms-leave-types.png",
      "/images/projects/hrms/hrms-regularization.png",
      "/images/projects/hrms/hrms-payroll.png",
    ],
    technologies: ["Kotlin", "Jetpack Compose", "MVVM", "Retrofit", "Material 3"],
    apkPath: "https://emerald-android-apks.vercel.app/apks/emerald-hrms.apk",
    relatedProjectSlug: "enterprise-hrms-platform",
  },
  {
    id: "prepaid",
    slug: "prepaid",
    appFolder: "prepaid_card_android_app",
    title: "Emerald Prepaid",
    shortName: "Prepaid",
    packageId: "com.emerald.prepaidcard",
    summary:
      "Prepaid card operations app for wallet overview, lot requests, and card lifecycle flows.",
    description:
      "Emerald Prepaid Android app covering secure login, wallet dashboard, lot generation requests, and card dispatch workflows backed by Spring Boot + RabbitMQ services.",
    coverImage: "/images/projects/prepaid/prepaid-dashboard.png",
    gallery: [
      "/images/projects/prepaid/prepaid-splash.png",
      "/images/projects/prepaid/prepaid-login.png",
      "/images/projects/prepaid/prepaid-dashboard.png",
      "/images/projects/prepaid/prepaid-lot-request.png",
    ],
    technologies: ["Kotlin", "MVVM", "Retrofit", "Coroutines", "Material 3"],
    apkPath: "https://emerald-android-apks.vercel.app/apks/emerald-prepaid.apk",
    relatedProjectSlug: "enterprise-prepaid-card-platform",
  },
  {
    id: "emerald-loans",
    slug: "emerald-loans",
    appFolder: "emerald_loans",
    title: "Emerald Loans",
    shortName: "Loans",
    packageId: "com.emerald.loans",
    summary:
      "NBFC loan customer app with OTP login, eligibility checks, and EMI planning.",
    description:
      "Emerald Loans Android experience for borrowers — OTP-based login, eligibility forms, application tracking, and an interactive EMI calculator with principal/interest breakdown.",
    coverImage: "/images/projects/android/android-home.png",
    gallery: [
      "/images/projects/android/android-login.png",
      "/images/projects/android/android-home.png",
      "/images/projects/android/android-eligibility.png",
      "/images/projects/android/android-emi.png",
    ],
    technologies: ["Kotlin", "Jetpack Compose", "MVVM", "Retrofit", "Material 3"],
    apkPath: "https://emerald-android-apks.vercel.app/apks/emerald-loans.apk",
    relatedProjectSlug: "emerald-loans-app",
  },
  {
    id: "nbfc-admin",
    slug: "nbfc-admin",
    appFolder: "nbfc_admin",
    title: "NBFC Admin",
    shortName: "NBFC Admin",
    packageId: "com.emerald.nbfc.admin",
    summary:
      "Admin Android console for NBFC operations, summaries, and role-based access control.",
    description:
      "NBFC Admin Android app for internal teams — operations dashboards, module-level access controls, and role management for loan platform administrators.",
    coverImage: "/images/projects/android/android-operations.png",
    gallery: [
      "/images/projects/android/android-operations.png",
      "/images/projects/android/android-roles.png",
      "/images/projects/android/android-home.png",
      "/images/projects/android/android-login.png",
    ],
    technologies: ["Kotlin", "Jetpack Compose", "MVVM", "Retrofit", "RBAC"],
    apkPath: "https://emerald-android-apks.vercel.app/apks/nbfc-admin.apk",
    relatedProjectSlug: "nbfc-admin-app",
  },
];

export function getDemoBySlug(slug: string): AppDemo | undefined {
  return APP_DEMOS.find((demo) => demo.slug === slug);
}
