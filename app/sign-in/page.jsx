import { redirect } from "next/navigation";

// The design calls this /sign-in. Keep /login working as an alias so existing
// links/bookmarks still work.
export default function SignInPage() {
  redirect("/login");
}
