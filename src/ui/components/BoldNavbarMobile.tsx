"use client";
/*
 * Documentation:
 * Bold navbar mobile — https://app.subframe.com/8b34e1c2f352/library?component=Bold+navbar+mobile_f905f6bd-ab80-464d-a940-fcb91b9ddf42
 */

import React from "react";
import * as SubframeCore from "@subframe/core";
import * as SubframeUtils from "../utils";

interface NavItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  selected?: boolean;
  className?: string;
}

const NavItem = React.forwardRef<HTMLDivElement, NavItemProps>(function NavItem(
  { children, selected = false, className, ...otherProps }: NavItemProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "group/0a1c836c flex h-8 cursor-pointer flex-col items-center justify-center gap-4 rounded-full px-4",
        { "bg-brand-200": selected },
        className
      )}
      ref={ref}
      {...otherProps}
    >
      {children ? (
        <span className="font-['Montserrat'] text-[15px] font-[600] leading-[20px] text-brand-900">
          {children}
        </span>
      ) : null}
    </div>
  );
});

interface BoldNavbarMobileRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  logo?: string;
  className?: string;
}

const BoldNavbarMobileRoot = React.forwardRef<
  HTMLDivElement,
  BoldNavbarMobileRootProps
>(function BoldNavbarMobileRoot(
  { children, logo, className, ...otherProps }: BoldNavbarMobileRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex w-full max-w-[1280px] flex-wrap items-center justify-between",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <div className="flex h-12 flex-col items-start justify-center gap-2 px-4">
        {logo ? (
          <img className="h-6 flex-none object-cover" src={logo} />
        ) : null}
      </div>
      {children ? (
        <div className="flex items-center gap-2 px-2">{children}</div>
      ) : null}
    </div>
  );
});

export const BoldNavbarMobile = Object.assign(BoldNavbarMobileRoot, {
  NavItem,
});
