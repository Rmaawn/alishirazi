"use client";

import * as runtime from "react/jsx-runtime";
import { useMemo, type ComponentType } from "react";

type MDXComponents = Record<string, ComponentType<Record<string, unknown>>>;

function useMDXComponent(code: string) {
  return useMemo(() => {
    const fn = new Function(code);
    return fn({ ...runtime }).default as ComponentType<{
      components?: MDXComponents;
    }>;
  }, [code]);
}

export function MDXContent({
  code,
  components,
}: {
  code: string;
  components?: MDXComponents;
}) {
  const Component = useMDXComponent(code);
  return <Component components={components} />;
}
