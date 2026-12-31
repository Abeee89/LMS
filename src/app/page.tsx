import { redirect } from "next/navigation";

import { dashboardPathFor } from "../components/layout/navigation.ts";
import { getServerSession } from "../modules/auth/session.ts";

export default async function HomePage() {
  let session = null;
  try {
    session = await getServerSession();
  } catch {
    session = null;
  }
  if (!session) {
    redirect("/login");
  }
  redirect(dashboardPathFor(session.user.role));
}
