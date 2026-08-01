import { PageTransition } from "./motion/PageTransition";
import { CommunityHub } from "./community/CommunityHub";

export default function Community() {
  return (
    <PageTransition>
        <CommunityHub />
    </PageTransition>
  );
}

