"use client";

import { ReactNode } from "react";
import { PartGroup, SectionHeading } from "@/lib/types";
import { useSidebar } from "@/hooks/useSidebar";
import Sidebar from "./Sidebar";
import Header from "./Header";
import MobileNav from "./MobileNav";

interface AppShellProps {
  children: ReactNode;
  groups: PartGroup[];
  currentStep: number | null;
  sections?: SectionHeading[];
}

export default function AppShell({
  children,
  groups,
  currentStep,
  sections,
}: AppShellProps) {
  const { isOpen, open, close } = useSidebar();

  return (
    <>
      <Sidebar groups={groups} currentStep={currentStep} sections={sections} />
      <MobileNav
        isOpen={isOpen}
        onClose={close}
        groups={groups}
        currentStep={currentStep}
        sections={sections}
      />
      <Header onMenuClick={open} />
      <main className="lg:ml-[280px] min-h-screen">{children}</main>
    </>
  );
}
