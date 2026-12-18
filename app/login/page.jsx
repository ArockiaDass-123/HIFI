"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { verifyAccount } from "../lib/demoAuth";
import { DEMO_USER } from "../lib/demoData";

/*
  Sign-in page (/login and /sign-in alias).
  Visual baseline: "2FA SIGN UP FINAL FLOW-Complete" — Sign-in empty (1467:28003).
  Frame: 1512 x 982. Card: (884,154,452,745). Onboarding column: (176,154,435,592).
  Auth logic/validation/session/MFA routing preserved (demo).
*/
const BENEFITS = [
  {
    title: "Get Started Quickly",
    text: "Integrate with developer friendly API\u2019s or pre-built solutions",
  },
  {
    title: "Support Any Business Model",
    text: "From SAAS, marketplaces, e-commerce, to platforms - use HIFI to accelerate payments",
  },
  {
    title: "Join The Forefront Of Payments",
    text: "Connect into over 300+ wallets and modernize your tech stack in under 5 minutes.",
  },
];

function CheckIcon() {
  return (
    <svg className="login-benefit-icon" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="8.5" fill="none" stroke="#F7F5FF" strokeWidth="1.2" />
      <path d="M6 10.2 8.7 13 14.2 7.4" fill="none" stroke="#F7F5FF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Wordmark traced from the same Figma export so rasterisation cannot drift. */
const HIFI_WORDMARK_PATH = "M12 12h7v1h-7z M33 12h6v1h-6z M45 12h7v1h-7z M58 12h21v1h-21z M83 12h7v1h-7z M105 12h14v1h-14z M12 13h7v1h-7z M33 13h6v1h-6z M45 13h7v1h-7z M58 13h21v1h-21z M83 13h7v1h-7z M105 13h18v1h-18z M12 14h7v1h-7z M33 14h6v1h-6z M45 14h7v1h-7z M58 14h21v1h-21z M83 14h7v1h-7z M105 14h3v1h-3z M117 14h7v1h-7z M12 15h7v1h-7z M33 15h6v1h-6z M45 15h7v1h-7z M58 15h21v1h-21z M83 15h7v1h-7z M105 15h3v1h-3z M122 15h3v1h-3z M12 16h6v1h-6z M33 16h6v1h-6z M45 16h7v1h-7z M58 16h21v1h-21z M83 16h7v1h-7z M105 16h3v1h-3z M123 16h3v1h-3z M12 17h6v1h-6z M33 17h6v1h-6z M45 17h7v1h-7z M58 17h21v1h-21z M83 17h7v1h-7z M105 17h3v1h-3z M124 17h3v1h-3z M12 18h6v1h-6z M33 18h6v1h-6z M45 18h7v1h-7z M58 18h6v1h-6z M83 18h7v1h-7z M105 18h3v1h-3z M124 18h3v1h-3z M12 19h6v1h-6z M33 19h6v1h-6z M45 19h7v1h-7z M58 19h6v1h-6z M83 19h7v1h-7z M105 19h3v1h-3z M125 19h2v1h-2z M12 20h6v1h-6z M33 20h6v1h-6z M45 20h7v1h-7z M58 20h6v1h-6z M83 20h7v1h-7z M105 20h3v1h-3z M125 20h2v1h-2z M12 21h6v1h-6z M33 21h6v1h-6z M45 21h7v1h-7z M58 21h6v1h-6z M83 21h7v1h-7z M105 21h3v1h-3z M125 21h2v1h-2z M137 21h7v1h-7z M12 22h6v1h-6z M33 22h6v1h-6z M45 22h7v1h-7z M58 22h6v1h-6z M83 22h7v1h-7z M105 22h3v1h-3z M125 22h2v1h-2z M135 22h11v1h-11z M153 22h3v1h-3z M171 22h2v1h-2z M12 23h6v1h-6z M33 23h6v1h-6z M45 23h7v1h-7z M58 23h6v1h-6z M83 23h7v1h-7z M105 23h3v1h-3z M124 23h3v1h-3z M134 23h4v1h-4z M144 23h4v1h-4z M154 23h2v1h-2z M170 23h3v1h-3z M12 24h7v1h-7z M33 24h6v1h-6z M45 24h7v1h-7z M58 24h6v1h-6z M83 24h7v1h-7z M105 24h3v1h-3z M124 24h3v1h-3z M133 24h3v1h-3z M146 24h2v1h-2z M154 24h3v1h-3z M170 24h3v1h-3z M12 25h27v1h-27z M45 25h7v1h-7z M58 25h19v1h-19z M83 25h7v1h-7z M105 25h3v1h-3z M124 25h2v1h-2z M133 25h2v1h-2z M146 25h3v1h-3z M155 25h2v1h-2z M170 25h2v1h-2z M12 26h27v1h-27z M45 26h7v1h-7z M58 26h19v1h-19z M83 26h7v1h-7z M105 26h3v1h-3z M123 26h3v1h-3z M132 26h3v1h-3z M147 26h2v1h-2z M155 26h3v1h-3z M169 26h3v1h-3z M12 27h27v1h-27z M45 27h7v1h-7z M58 27h19v1h-19z M83 27h7v1h-7z M105 27h3v1h-3z M121 27h4v1h-4z M147 27h2v1h-2z M156 27h2v1h-2z M169 27h2v1h-2z M12 28h27v1h-27z M45 28h7v1h-7z M58 28h19v1h-19z M83 28h7v1h-7z M105 28h19v1h-19z M147 28h2v1h-2z M156 28h2v1h-2z M169 28h2v1h-2z M12 29h27v1h-27z M45 29h7v1h-7z M58 29h19v1h-19z M83 29h7v1h-7z M105 29h17v1h-17z M147 29h2v1h-2z M156 29h3v1h-3z M168 29h3v1h-3z M12 30h7v1h-7z M33 30h6v1h-6z M45 30h7v1h-7z M58 30h19v1h-19z M83 30h7v1h-7z M105 30h3v1h-3z M143 30h6v1h-6z M157 30h2v1h-2z M168 30h2v1h-2z M12 31h6v1h-6z M33 31h6v1h-6z M45 31h7v1h-7z M58 31h6v1h-6z M83 31h7v1h-7z M105 31h3v1h-3z M136 31h13v1h-13z M157 31h3v1h-3z M167 31h3v1h-3z M12 32h6v1h-6z M33 32h6v1h-6z M45 32h7v1h-7z M58 32h6v1h-6z M83 32h7v1h-7z M105 32h3v1h-3z M134 32h6v1h-6z M147 32h2v1h-2z M158 32h2v1h-2z M167 32h2v1h-2z M12 33h6v1h-6z M33 33h6v1h-6z M45 33h7v1h-7z M58 33h6v1h-6z M83 33h7v1h-7z M105 33h3v1h-3z M133 33h4v1h-4z M147 33h2v1h-2z M158 33h3v1h-3z M167 33h2v1h-2z M12 34h6v1h-6z M33 34h6v1h-6z M45 34h7v1h-7z M58 34h6v1h-6z M83 34h7v1h-7z M105 34h3v1h-3z M132 34h3v1h-3z M147 34h2v1h-2z M159 34h2v1h-2z M166 34h3v1h-3z M12 35h6v1h-6z M33 35h6v1h-6z M45 35h7v1h-7z M58 35h6v1h-6z M83 35h7v1h-7z M105 35h3v1h-3z M132 35h2v1h-2z M147 35h2v1h-2z M159 35h2v1h-2z M166 35h2v1h-2z M12 36h6v1h-6z M33 36h6v1h-6z M45 36h7v1h-7z M58 36h6v1h-6z M83 36h7v1h-7z M105 36h3v1h-3z M131 36h3v1h-3z M146 36h3v1h-3z M160 36h2v1h-2z M166 36h2v1h-2z M12 37h6v1h-6z M33 37h6v1h-6z M45 37h7v1h-7z M58 37h6v1h-6z M83 37h7v1h-7z M105 37h3v1h-3z M131 37h3v1h-3z M146 37h3v1h-3z M160 37h2v1h-2z M165 37h2v1h-2z M12 38h6v1h-6z M33 38h6v1h-6z M45 38h7v1h-7z M58 38h6v1h-6z M83 38h7v1h-7z M105 38h3v1h-3z M131 38h3v1h-3z M146 38h3v1h-3z M160 38h3v1h-3z M165 38h2v1h-2z M12 39h6v1h-6z M33 39h6v1h-6z M45 39h7v1h-7z M58 39h6v1h-6z M83 39h7v1h-7z M105 39h3v1h-3z M131 39h3v1h-3z M145 39h4v1h-4z M161 39h2v1h-2z M164 39h3v1h-3z M12 40h7v1h-7z M33 40h6v1h-6z M45 40h7v1h-7z M58 40h6v1h-6z M83 40h7v1h-7z M105 40h3v1h-3z M132 40h2v1h-2z M143 40h6v1h-6z M161 40h5v1h-5z M12 41h7v1h-7z M33 41h6v1h-6z M45 41h7v1h-7z M58 41h6v1h-6z M83 41h7v1h-7z M105 41h3v1h-3z M132 41h4v1h-4z M141 41h4v1h-4z M147 41h2v1h-2z M162 41h4v1h-4z M12 42h7v1h-7z M33 42h6v1h-6z M45 42h7v1h-7z M57 42h7v1h-7z M83 42h7v1h-7z M105 42h3v1h-3z M133 42h11v1h-11z M147 42h2v1h-2z M162 42h3v1h-3z M12 43h7v1h-7z M33 43h6v1h-6z M45 43h7v1h-7z M58 43h6v1h-6z M83 43h7v1h-7z M105 43h3v1h-3z M135 43h6v1h-6z M147 43h2v1h-2z M162 43h3v1h-3z M162 44h2v1h-2z M162 45h2v1h-2z M161 46h3v1h-3z M161 47h2v1h-2z M161 48h2v1h-2z M160 49h2v1h-2z M155 50h1v1h-1z M159 50h3v1h-3z M155 51h6v1h-6z M155 52h5v1h-5z";

function HifiWordmark() {
  return (
    <svg viewBox="0 0 190 65" role="img" focusable="false" aria-hidden="true">
      <path d={HIFI_WORDMARK_PATH} fill="currentColor" shapeRendering="crispEdges" />
    </svg>
  );
}

/* Footer line traced from the Figma export; DOM links stay interactive. */
const FOOTER_DARK_PATH = "M12 5h5v1h-5z M44 5h1v1h-1z M48 5h1v1h-1z M58 5h1v1h-1z M195 5h3v1h-3z M12 6h8v1h-8z M44 6h1v1h-1z M48 6h1v1h-1z M58 6h1v1h-1z M188 6h2v1h-2z M194 6h2v1h-2z M197 6h3v1h-3z M12 7h2v1h-2z M19 7h2v1h-2z M44 7h1v1h-1z M48 7h1v1h-1z M58 7h1v1h-1z M188 7h2v1h-2z M193 7h2v1h-2z M199 7h1v1h-1z M12 8h2v1h-2z M19 8h2v1h-2z M25 8h5v1h-5z M34 8h7v1h-7z M43 8h1v1h-1z M47 8h4v1h-4z M58 8h6v1h-6z M69 8h5v1h-5z M75 8h1v1h-1z M78 8h1v1h-1z M84 8h2v1h-2z M89 8h5v1h-5z M103 8h7v1h-7z M113 8h6v1h-6z M128 8h5v1h-5z M134 8h2v1h-2z M139 8h6v1h-6z M149 8h5v1h-5z M158 8h6v1h-6z M167 8h2v1h-2z M174 8h1v1h-1z M178 8h7v1h-7z M187 8h5v1h-5z M199 8h1v1h-1z M12 9h2v1h-2z M20 9h1v1h-1z M24 9h2v1h-2z M29 9h2v1h-2z M34 9h2v1h-2z M39 9h2v1h-2z M48 9h1v1h-1z M58 9h2v1h-2z M63 9h2v1h-2z M68 9h2v1h-2z M73 9h3v1h-3z M78 9h2v1h-2z M84 9h1v1h-1z M88 9h2v1h-2z M93 9h2v1h-2z M102 9h2v1h-2z M107 9h3v1h-3z M113 9h2v1h-2z M118 9h2v1h-2z M127 9h2v1h-2z M133 9h3v1h-3z M138 9h2v1h-2z M143 9h2v1h-2z M148 9h2v1h-2z M153 9h2v1h-2z M157 9h2v1h-2z M163 9h2v1h-2z M167 9h2v1h-2z M174 9h1v1h-1z M178 9h2v1h-2z M183 9h2v1h-2z M188 9h2v1h-2z M199 9h1v1h-1z M12 10h2v1h-2z M20 10h2v1h-2z M23 10h2v1h-2z M30 10h2v1h-2z M34 10h1v1h-1z M40 10h2v1h-2z M48 10h1v1h-1z M58 10h1v1h-1z M64 10h1v1h-1z M67 10h2v1h-2z M74 10h2v1h-2z M79 10h1v1h-1z M84 10h1v1h-1z M87 10h2v1h-2z M94 10h1v1h-1z M101 10h2v1h-2z M108 10h2v1h-2z M113 10h1v1h-1z M119 10h1v1h-1z M127 10h1v1h-1z M134 10h2v1h-2z M138 10h1v1h-1z M144 10h1v1h-1z M147 10h2v1h-2z M154 10h1v1h-1z M157 10h2v1h-2z M164 10h1v1h-1z M167 10h2v1h-2z M174 10h1v1h-1z M178 10h1v1h-1z M184 10h2v1h-2z M188 10h2v1h-2z M197 10h3v1h-3z M12 11h2v1h-2z M20 11h2v1h-2z M23 11h2v1h-2z M30 11h2v1h-2z M34 11h1v1h-1z M40 11h2v1h-2z M48 11h1v1h-1z M58 11h1v1h-1z M64 11h1v1h-1z M67 11h2v1h-2z M75 11h1v1h-1z M79 11h2v1h-2z M83 11h2v1h-2z M87 11h9v1h-9z M101 11h2v1h-2z M109 11h1v1h-1z M113 11h1v1h-1z M119 11h2v1h-2z M127 11h1v1h-1z M134 11h2v1h-2z M137 11h2v1h-2z M147 11h2v1h-2z M157 11h1v1h-1z M164 11h2v1h-2z M167 11h2v1h-2z M174 11h1v1h-1z M178 11h1v1h-1z M184 11h2v1h-2z M188 11h2v1h-2z M195 11h3v1h-3z M12 12h2v1h-2z M20 12h1v1h-1z M23 12h2v1h-2z M30 12h2v1h-2z M34 12h1v1h-1z M40 12h2v1h-2z M48 12h1v1h-1z M58 12h1v1h-1z M64 12h1v1h-1z M67 12h2v1h-2z M75 12h1v1h-1z M79 12h2v1h-2z M83 12h1v1h-1z M87 12h8v1h-8z M101 12h2v1h-2z M109 12h1v1h-1z M113 12h1v1h-1z M119 12h2v1h-2z M127 12h1v1h-1z M134 12h2v1h-2z M137 12h2v1h-2z M147 12h2v1h-2z M157 12h1v1h-1z M164 12h2v1h-2z M167 12h2v1h-2z M174 12h1v1h-1z M178 12h1v1h-1z M184 12h2v1h-2z M188 12h2v1h-2z M195 12h1v1h-1z M12 13h2v1h-2z M19 13h2v1h-2z M23 13h2v1h-2z M30 13h2v1h-2z M34 13h1v1h-1z M40 13h2v1h-2z M48 13h1v1h-1z M58 13h1v1h-1z M64 13h1v1h-1z M67 13h2v1h-2z M74 13h2v1h-2z M80 13h1v1h-1z M82 13h2v1h-2z M87 13h2v1h-2z M101 13h2v1h-2z M108 13h2v1h-2z M113 13h1v1h-1z M119 13h2v1h-2z M127 13h1v1h-1z M134 13h2v1h-2z M138 13h1v1h-1z M147 13h2v1h-2z M157 13h2v1h-2z M164 13h1v1h-1z M168 13h1v1h-1z M174 13h1v1h-1z M178 13h1v1h-1z M184 13h2v1h-2z M188 13h2v1h-2z M12 14h2v1h-2z M18 14h3v1h-3z M24 14h1v1h-1z M29 14h2v1h-2z M34 14h1v1h-1z M40 14h2v1h-2z M48 14h1v1h-1z M58 14h1v1h-1z M64 14h1v1h-1z M68 14h2v1h-2z M74 14h2v1h-2z M80 14h4v1h-4z M88 14h1v1h-1z M93 14h2v1h-2z M102 14h2v1h-2z M108 14h2v1h-2z M113 14h1v1h-1z M119 14h2v1h-2z M127 14h2v1h-2z M133 14h3v1h-3z M138 14h2v1h-2z M144 14h1v1h-1z M148 14h1v1h-1z M153 14h2v1h-2z M157 14h2v1h-2z M163 14h2v1h-2z M168 14h2v1h-2z M173 14h2v1h-2z M178 14h1v1h-1z M184 14h2v1h-2z M188 14h2v1h-2z M12 15h7v1h-7z M24 15h6v1h-6z M34 15h1v1h-1z M40 15h2v1h-2z M48 15h3v1h-3z M58 15h1v1h-1z M64 15h1v1h-1z M69 15h5v1h-5z M75 15h1v1h-1z M81 15h2v1h-2z M88 15h6v1h-6z M102 15h8v1h-8z M113 15h1v1h-1z M119 15h2v1h-2z M128 15h8v1h-8z M139 15h6v1h-6z M148 15h6v1h-6z M158 15h6v1h-6z M168 15h7v1h-7z M178 15h1v1h-1z M184 15h2v1h-2z M189 15h3v1h-3z M195 15h2v1h-2z M13 16h3v1h-3z M26 16h3v1h-3z M34 16h1v1h-1z M50 16h1v1h-1z M58 16h1v1h-1z M64 16h1v1h-1z M70 16h3v1h-3z M75 16h1v1h-1z M81 16h1v1h-1z M90 16h3v1h-3z M104 16h3v1h-3z M109 16h1v1h-1z M113 16h1v1h-1z M119 16h1v1h-1z M130 16h2v1h-2z M134 16h1v1h-1z M140 16h3v1h-3z M150 16h3v1h-3z M160 16h2v1h-2z M170 16h2v1h-2z M174 16h1v1h-1z M178 16h1v1h-1z M190 16h2v1h-2z M195 16h1v1h-1z";
const FOOTER_PURPLE_PATH = "M216 4h1v1h-1z M208 5h3v1h-3z M215 5h2v1h-2z M245 5h1v1h-1z M252 5h1v1h-1z M206 6h7v1h-7z M245 6h1v1h-1z M252 6h1v1h-1z M206 7h2v1h-2z M211 7h2v1h-2z M245 7h1v1h-1z M252 7h1v1h-1z M206 8h2v1h-2z M216 8h1v1h-1z M221 8h7v1h-7z M230 8h7v1h-7z M245 8h1v1h-1z M252 8h1v1h-1z M256 8h1v1h-1z M258 8h5v1h-5z M206 9h2v1h-2z M216 9h1v1h-1z M220 9h2v1h-2z M225 9h3v1h-3z M230 9h3v1h-3z M236 9h2v1h-2z M245 9h1v1h-1z M252 9h1v1h-1z M256 9h2v1h-2z M262 9h2v1h-2z M207 10h4v1h-4z M216 10h1v1h-1z M219 10h2v1h-2z M226 10h2v1h-2z M230 10h2v1h-2z M237 10h1v1h-1z M245 10h1v1h-1z M252 10h1v1h-1z M256 10h2v1h-2z M263 10h1v1h-1z M210 11h3v1h-3z M216 11h1v1h-1z M219 11h2v1h-2z M226 11h2v1h-2z M230 11h2v1h-2z M237 11h1v1h-1z M245 11h1v1h-1z M252 11h1v1h-1z M256 11h1v1h-1z M263 11h2v1h-2z M212 12h1v1h-1z M216 12h1v1h-1z M219 12h2v1h-2z M226 12h2v1h-2z M230 12h2v1h-2z M237 12h1v1h-1z M245 12h1v1h-1z M252 12h1v1h-1z M256 12h1v1h-1z M263 12h2v1h-2z M206 13h1v1h-1z M212 13h2v1h-2z M216 13h1v1h-1z M219 13h2v1h-2z M226 13h2v1h-2z M230 13h2v1h-2z M237 13h1v1h-1z M245 13h1v1h-1z M252 13h1v1h-1z M256 13h1v1h-1z M263 13h1v1h-1z M206 14h2v1h-2z M212 14h1v1h-1z M216 14h1v1h-1z M220 14h2v1h-2z M225 14h3v1h-3z M230 14h2v1h-2z M237 14h1v1h-1z M245 14h2v1h-2z M251 14h2v1h-2z M256 14h2v1h-2z M262 14h2v1h-2z M207 15h6v1h-6z M216 15h1v1h-1z M220 15h8v1h-8z M230 15h2v1h-2z M237 15h1v1h-1z M246 15h6v1h-6z M256 15h7v1h-7z M266 15h2v1h-2z M209 16h2v1h-2z M216 16h1v1h-1z M222 16h2v1h-2z M226 16h2v1h-2z M237 16h1v1h-1z M248 16h2v1h-2z M256 16h1v1h-1z M259 16h3v1h-3z M226 17h2v1h-2z M256 17h1v1h-1z M205 18h64v1h-64z M220 19h7v1h-7z M256 19h1v1h-1z M222 20h4v1h-4z M256 20h1v1h-1z";

function FooterLine() {
  return (
    <svg className="login-footer-art" viewBox="0 0 280 24" aria-hidden="true" focusable="false">
      <path d={FOOTER_DARK_PATH} fill="#111012" shapeRendering="crispEdges" />
      <path d={FOOTER_PURPLE_PATH} fill="#6200ee" shapeRendering="crispEdges" />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("created") === "1") {
      setMessage("Credential created. Sign in with your new email and password.");
    }
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setMessage("Please enter your email address and password.");
      return;
    }
    if (!verifyAccount(email.trim(), password)) {
      setMessage("Invalid email or password.");
      return;
    }
    // Demo flow: password passed, then require authenticator verification.
    window.sessionStorage.setItem("hifi-pending-email", email.trim().toLowerCase());
    setMessage("");
    router.push("/verify-authenticator");
  }

  function handleGoogleSignIn() {
    // Demo placeholder: wire to real OAuth in production.
    window.sessionStorage.setItem("hifi-pending-email", DEMO_USER.email);
    setMessage("Google sign-in is a demo placeholder. Continuing to verification.");
    router.push("/verify-authenticator?provider=google");
  }

  const canSubmit = email.trim().length > 0 && password.trim().length > 0;

  return (
    <main className="login-page">
      {/* Background artwork layer. Spec calls for exact Figma dark-wave artwork
          (4096x2384 source, image layer at -176,0 sized 1689.21x982, FILL).
          Original isolated artwork asset is not present in repo; using a
          positioned gradient+wave approximation clipped to viewport. */}
      <div className="login-wave" aria-hidden="true">
        <svg viewBox="0 0 1689.21 982" preserveAspectRatio="none">
          <defs>
            <linearGradient id="loginLine" x1="0" y1="0" x2="1" y2="0.8">
              <stop offset="0%" stopColor="#7a1a6a" />
              <stop offset="35%" stopColor="#d84a8a" />
              <stop offset="60%" stopColor="#f08ab0" />
              <stop offset="100%" stopColor="#f2a6b8" />
            </linearGradient>
          </defs>
          {Array.from({ length: 22 }).map((_, i) => (
            <path
              key={i}
              d={`M -80 ${430 + i * 18} C 260 ${180 + i * 10}, 520 ${700 + i * 12}, 860 ${360 + i * 14} S 1260 ${180 + i * 16}, 1500 ${430 + i * 14} S 1720 ${640 + i * 8}, 1800 ${320 + i * 16}`}
              fill="none"
              stroke="url(#loginLine)"
              strokeWidth="1.2"
              opacity={0.12 + i * 0.018}
            />
          ))}
        </svg>
      </div>

      <section className="login-marketing" aria-label="HIFI Pay onboarding">
        <p className="login-eyebrow">Get started with</p>
        <h1 className="login-hero" aria-label="HIFI Pay">
          <span className="login-hero-icon" aria-hidden="true">
            <img className="login-brand-img" src="/Logo.png" width={41} height={41} alt="" />
          </span>
          <span className="login-hero-wordmark">
            <span className="login-hero-hifi">HIFI</span>
            <span className="login-hero-pay"> pay</span>
          </span>
        </h1>
        <p className="login-lead">
          We are onboarding select merchants for H2 2023. Please fill out our onboarding form to request access and we will be in touch within 24 hours.
        </p>

        <div className="login-benefits" aria-label="Benefits">
          {BENEFITS.map((item) => (
            <div className="login-benefit" key={item.title}>
              <h2 className="login-benefit-title">{item.title}</h2>
              <div className="login-benefit-row">
                <CheckIcon />
                <p className="login-benefit-text">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="login-card compact" aria-label="Sign in to HIFI Pay">
        <div className="login-brand" aria-label="HIFI Pay">
          <span className="login-brand-icon" aria-hidden="true">
            <img className="login-brand-img" src="/Logo.png" width={41} height={41} alt="" />
          </span>
          <span className="login-brand-name"><HifiWordmark /></span>
        </div>

        <div className="login-heading">
          <p className="login-welcome">Welcome</p>
          <h2>Sign in to HIFI Pay</h2>
        </div>

        <button className="login-google-btn" type="button" onClick={handleGoogleSignIn}>
          <span className="login-google-g" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
              <path fill="#4285F4" d="M12 10h12v1h-12z M12 11h12v1h-12z M12 12h12v1h-12z M12 13h12v1h-12z M19 14h5v1h-5z M19 15h4v1h-4z M19 16h4v1h-4z M18 17h5v1h-5z M17 18h5v1h-5z M18 19h4v1h-4z M19 20h2v1h-2z"/>
              <path fill="#34A853" d="M4 15h1v1h-1z M3 16h3v1h-3z M2 17h5v1h-5z M2 18h6v1h-6z M3 19h6v1h-6z M15 19h2v1h-2z M3 20h16v1h-16z M5 21h15v1h-15z M6 22h13v1h-13z M8 23h8v1h-8z"/>
              <path fill="#FBBC05" d="M1 7h1v1h-1z M1 8h2v1h-2z M1 9h4v1h-4z M0 10h5v1h-5z M0 11h5v1h-5z M0 12h5v1h-5z M0 13h5v1h-5z M0 14h5v1h-5z M1 15h3v1h-3z M1 16h2v1h-2z"/>
              <path fill="#EA4335" d="M10 0h5v1h-5z M7 1h11v1h-11z M5 2h14v1h-14z M4 3h16v1h-16z M3 4h9v1h-9z M13 4h6v1h-6z M2 5h6v1h-6z M16 5h2v1h-2z M2 6h5v1h-5z M2 7h4v1h-4z M4 8h2v1h-2z"/>
            </svg>
          </span>
          <span className="login-google-label">Sign in Using Google</span>
        </button>

        <div className="login-divider" aria-hidden="true">
          <span />
          <p>or</p>
          <span />
        </div>

        <form className="login-form" onSubmit={handleSubmit} autoComplete="off">
          <label className="sr-only" htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            className="login-field"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="off"
            required
          />

          <label className="sr-only" htmlFor="password">Password</label>
          <div className="login-password-wrap">
            <input
              id="password"
              name="password"
              className="login-field"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
            <button
              className="login-show-password"
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
                  <path d="M3 3l18 18" />
                  <path d="M10.58 10.58a2 2 0 102.83 2.83" />
                  <path d="M9.36 5.37A9.77 9.77 0 0112 5c5 0 9.27 3.11 11 7-0.73 1.64-1.84 3.08-3.22 4.22M6.61 6.61C4.62 7.86 3.07 9.73 2 12c1.73 3.89 6 7 10 7a9.77 9.77 0 005.39-1.61" strokeLinecap="round"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
                  <path d="M2 12s3.64-7 10-7 10 7 10 7-3.64 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="2.7" />
                </svg>
              )}
            </button>
          </div>

          <button className={`login-submit ${canSubmit ? "ready" : ""}`} type="submit">
            <span className="login-submit-label">Sign in</span>
          </button>
        </form>

        {message ? <p className="login-message" role="status">{message}</p> : null}

        <div className="login-footer">
          <Link className="login-forgot" href="/forgot-password">Forgot password?</Link>
          <p className="login-signup">
            Don&apos;t have an account? <Link href="/signup">Sign Up.</Link>
          </p>
          <FooterLine />
        </div>
      </section>
    </main>
  );
}