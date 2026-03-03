import { useActor } from "@/hooks/useActor";
import { useSeedData } from "@/hooks/useQueries";
import { useEffect } from "react";

export default function SeedInitializer() {
  const { actor, isFetching } = useActor();
  const seed = useSeedData();

  useEffect(() => {
    if (
      actor &&
      !isFetching &&
      !seed.isPending &&
      !seed.isSuccess &&
      !seed.isError
    ) {
      seed.mutate();
    }
  }, [actor, isFetching, seed]);

  return null;
}
