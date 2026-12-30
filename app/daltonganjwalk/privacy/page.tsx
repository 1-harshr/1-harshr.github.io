import { Policy, policyMetadata } from "@/components/gtedaltonganj/Policy";
import { gtedaltonganj } from "@/content/gtedaltonganj";

export const metadata = policyMetadata;

// The policy's first address. Released versions of the game open it, so it has to keep working: it goes
// to the new address, and holds the policy too in case the browser doesn't follow.
export default function OldPolicy() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${gtedaltonganj.privacyPath}`} />
      <Policy />
    </>
  );
}
