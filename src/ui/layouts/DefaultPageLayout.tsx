"use client";
/*
 * Documentation:
 * Default Page Layout — https://app.subframe.com/8b34e1c2f352/library?component=Default+Page+Layout_a57b1c43-310a-493f-b807-8cc88e2452cf
 * Dropdown Menu — https://app.subframe.com/8b34e1c2f352/library?component=Dropdown+Menu_99951515-459b-4286-919e-a89e7549b43b
 * Sidebar with collapsible sections — https://app.subframe.com/8b34e1c2f352/library?component=Sidebar+with+collapsible+sections_47616606-525d-4c53-9481-68784d7159c2
 */

import React from "react";
import { FeatherContact } from "@subframe/core";
import { FeatherFormInput } from "@subframe/core";
import { FeatherLayoutDashboard } from "@subframe/core";
import { FeatherUser } from "@subframe/core";
import { FeatherUsers } from "@subframe/core";
import * as SubframeCore from "@subframe/core";
import { DropdownMenu } from "../components/DropdownMenu";
import { SidebarWithCollapsibleSections } from "../components/SidebarWithCollapsibleSections";
import * as SubframeUtils from "../utils";

interface DefaultPageLayoutRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

const DefaultPageLayoutRoot = React.forwardRef<
  HTMLDivElement,
  DefaultPageLayoutRootProps
>(function DefaultPageLayoutRoot(
  { children, className, ...otherProps }: DefaultPageLayoutRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex h-screen w-full items-center gap-2",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <SidebarWithCollapsibleSections
        className="h-auto w-72 flex-none self-stretch"
        header={
          <SubframeCore.DropdownMenu.Root>
            <SubframeCore.DropdownMenu.Trigger asChild={true}>
              <div className="flex w-full items-center gap-4 px-3">
                <img
                  className="h-6 w-6 flex-none object-contain"
                  src="https://res.cloudinary.com/subframe/image/upload/v1769214324/uploads/34112/a9wnxcf8iuivpeyhfrty.png"
                />
                <div className="flex grow shrink-0 basis-0 flex-col items-start">
                  <span className="w-full text-body-bold font-body-bold text-default-font">
                    Jason Orlando
                  </span>
                  <span className="text-caption font-caption text-subtext-color">
                    jorlando@italialacrosse.us
                  </span>
                </div>
              </div>
            </SubframeCore.DropdownMenu.Trigger>
            <SubframeCore.DropdownMenu.Portal>
              <SubframeCore.DropdownMenu.Content
                side="bottom"
                align="start"
                sideOffset={4}
                asChild={true}
              >
                <DropdownMenu>
                  <div className="flex w-full items-center gap-4 px-3 pt-2 pb-3">
                    <img
                      className="h-6 w-6 flex-none object-cover"
                      src="https://res.cloudinary.com/subframe/image/upload/v1711417507/shared/y2rsnhq3mex4auk54aye.png"
                    />
                    <div className="flex grow shrink-0 basis-0 flex-col items-start">
                      <span className="line-clamp-1 w-full text-body-bold font-body-bold text-default-font">
                        Subframe
                      </span>
                      <span className="line-clamp-1 w-full text-caption font-caption text-subtext-color">
                        subframe.com
                      </span>
                    </div>
                  </div>
                  <DropdownMenu.DropdownItem icon={null}>
                    Invite team members
                  </DropdownMenu.DropdownItem>
                  <DropdownMenu.DropdownItem icon={null}>
                    Settings
                  </DropdownMenu.DropdownItem>
                  <DropdownMenu.DropdownItem icon={null}>
                    Sign out
                  </DropdownMenu.DropdownItem>
                </DropdownMenu>
              </SubframeCore.DropdownMenu.Content>
            </SubframeCore.DropdownMenu.Portal>
          </SubframeCore.DropdownMenu.Root>
        }
      >
        <div className="flex w-full flex-col items-start">
          <SidebarWithCollapsibleSections.NavItem
            selected={true}
            icon={<FeatherLayoutDashboard />}
          >
            Dashboard
          </SidebarWithCollapsibleSections.NavItem>
          <SidebarWithCollapsibleSections.NavItem icon={<FeatherContact />}>
            Contacts
          </SidebarWithCollapsibleSections.NavItem>
          <SidebarWithCollapsibleSections.NavItem icon={<FeatherFormInput />}>
            Forms
          </SidebarWithCollapsibleSections.NavItem>
        </div>
        <SidebarWithCollapsibleSections.NavSection label="Men's">
          <SidebarWithCollapsibleSections.NavItem icon={<FeatherUsers />}>
            Senior Player Pool
          </SidebarWithCollapsibleSections.NavItem>
          <SidebarWithCollapsibleSections.NavItem icon={<FeatherUser />}>
            U20 Player Pool
          </SidebarWithCollapsibleSections.NavItem>
          <SidebarWithCollapsibleSections.NavItem icon={<FeatherContact />}>
            All Contacts
          </SidebarWithCollapsibleSections.NavItem>
        </SidebarWithCollapsibleSections.NavSection>
        <SidebarWithCollapsibleSections.NavSection label="Women's">
          <SidebarWithCollapsibleSections.NavItem icon={<FeatherUsers />}>
            Senior Player Pool
          </SidebarWithCollapsibleSections.NavItem>
          <SidebarWithCollapsibleSections.NavItem icon={<FeatherUser />}>
            U20 Player Pool
          </SidebarWithCollapsibleSections.NavItem>
          <SidebarWithCollapsibleSections.NavItem icon={<FeatherContact />}>
            All Contacts
          </SidebarWithCollapsibleSections.NavItem>
        </SidebarWithCollapsibleSections.NavSection>
      </SidebarWithCollapsibleSections>
      <div className="flex grow shrink-0 basis-0 flex-col items-center self-stretch">
        {children ? (
          <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-4 overflow-y-auto bg-default-background">
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
});

export const DefaultPageLayout = DefaultPageLayoutRoot;
