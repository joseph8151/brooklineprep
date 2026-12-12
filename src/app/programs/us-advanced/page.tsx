import { getProgram } from "@/content/programs";
import { pageMeta } from "@/lib/seo";
import ProgramDetail from "@/components/ProgramDetail";

const program = getProgram("us-advanced");

export const metadata = pageMeta({
  title: program.seo.title,
  description: program.seo.description,
  path: "/programs/us-advanced/",
});

export default function Page() {
  return <ProgramDetail program={program} />;
}
