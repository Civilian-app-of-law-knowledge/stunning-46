import { Href, Link } from "expo-router";
import { openBrowserAsync, WebBrowserPresentationStyle } from "expo-web-browser";
import { type ComponentProps } from "react";
import { getLinkA11yProps } from "@/lib/accessibility";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { 
  href: Href & string;
  children?: React.ReactNode;
};

export function ExternalLink({ href, children, ...rest }: Props) {
  // Extract text for accessibility label
  const label = typeof children === 'string' ? children : 'External link';
  
  return (
    <Link
      target="_blank"
      {...rest}
      {...getLinkA11yProps(label, { external: true })}
      href={href}
      onPress={async (event) => {
        if (process.env.EXPO_OS !== "web") {
          // Prevent the default behavior of linking to the default browser on native.
          event.preventDefault();
          // Open the link in an in-app browser.
          await openBrowserAsync(href, {
            presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
          });
        }
      }}
    >
      {children}
    </Link>
  );
}
