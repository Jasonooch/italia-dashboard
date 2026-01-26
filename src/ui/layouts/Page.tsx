"use client";
/*
 * Documentation:
 * Button — https://app.subframe.com/8b34e1c2f352/library?component=Button_3b777358-b86b-40af-9327-891efc6826fe
 * Icon Button — https://app.subframe.com/8b34e1c2f352/library?component=Icon+Button_af9405b1-8c54-4e01-9786-5aad308224f6
 * Page — https://app.subframe.com/8b34e1c2f352/library?component=Page_69e7419c-3b57-4a93-b427-55431f8de580
 * Topbar with center logo — https://app.subframe.com/8b34e1c2f352/library?component=Topbar+with+center+logo_913b7c80-24e7-4703-98b2-33b06df146a5
 */

import React from "react";
import { FeatherMenu } from "@subframe/core";
import { FeatherSearch } from "@subframe/core";
import { Button } from "../components/Button";
import { IconButton } from "../components/IconButton";
import { TopbarWithCenterLogo } from "../components/TopbarWithCenterLogo";
import * as SubframeUtils from "../utils";

interface PageRootProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

const PageRoot = React.forwardRef<HTMLDivElement, PageRootProps>(
  function PageRoot(
    { children, className, ...otherProps }: PageRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "flex h-screen w-full flex-col items-center",
          className
        )}
        ref={ref}
        {...otherProps}
      >
        <TopbarWithCenterLogo
          className="sticky top-0 mobile:hidden"
          leftSlot={
            <>
              <IconButton
                variant="inverse"
                size="large"
                icon={<FeatherMenu />}
              />
              <TopbarWithCenterLogo.NavItem className="hidden" selected={true}>
                Home
              </TopbarWithCenterLogo.NavItem>
              <TopbarWithCenterLogo.NavItem className="hidden">
                Inbox
              </TopbarWithCenterLogo.NavItem>
              <TopbarWithCenterLogo.NavItem className="hidden">
                Reports
              </TopbarWithCenterLogo.NavItem>
            </>
          }
          centerSlot={
            <img
              className="h-12 flex-none object-cover"
              src="https://res.cloudinary.com/subframe/image/upload/v1769282069/uploads/34112/qtexxp5115zcaoaavfyg.png"
            />
          }
          rightSlot={
            <>
              <IconButton icon={<FeatherSearch />} />
              <Button className="hidden">Sign Up</Button>
            </>
          }
        />
        {children ? (
          <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-4 overflow-y-auto bg-default-background">
            {children}
          </div>
        ) : null}
      </div>
    );
  }
);

export const Page = PageRoot;
