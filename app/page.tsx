import { ModeToggle } from "@/components/ui/ModeTogle";
import Page from "./dashboard/page";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import React from "react";
import { Button } from "@/components/ui/button";

function page() {
  return (
    <div>
      <Page />
    </div>
  );
}

export default page;
