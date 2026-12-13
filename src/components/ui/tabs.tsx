"use client";
import * as P from "@radix-ui/react-tabs";
import type { ComponentProps } from "react";

export const Tabs = P.Root;
export const TabsContent = P.Content;
export const TabsList = (props: ComponentProps<typeof P.List>) => <P.List {...props} className="flex flex-wrap gap-2" />;
export const TabsTrigger = (props: ComponentProps<typeof P.Trigger>) => (
  <P.Trigger {...props} className="rounded-full border border-line px-4 py-2 data-[state=active]:border-brand data-[state=active]:bg-brand data-[state=active]:text-white" />
);
