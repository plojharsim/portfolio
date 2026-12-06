/** Certifikáty zobrazené na webu (PDF v `public/certifikaty/`). Počítadlo v „O mně“ se řídí tímto seznamem. */
export const certificates = {
  python1: "/certifikaty/python1_certifikat.pdf",
  htmlJs: "/certifikaty/html_js_certifikat.pdf",
  python2: "/certifikaty/python2_certifikat.pdf",
  java: "/certifikaty/java_certifikat.pdf",
  python3: "/certifikaty/python3_certifikat.pdf",
  unity: "/certifikaty/unity_certifikat.pdf",
} as const;

export const certificateCount = Object.keys(certificates).length;
