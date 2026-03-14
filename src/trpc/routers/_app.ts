import { router } from "../init";
import { submissionRouter } from "./submission";

export const appRouter = router({
	submission: submissionRouter,
});

export type AppRouter = typeof appRouter;
