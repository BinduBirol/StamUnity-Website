import { DashboardSkeleton } from "@/components/community/DashboardStates";
import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <Container className="py-20">
      <DashboardSkeleton />
    </Container>
  );
}
