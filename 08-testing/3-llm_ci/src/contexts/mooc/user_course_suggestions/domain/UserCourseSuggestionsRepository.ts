import { UserId } from "../../users/domain/UserId";
import { UserCourseSuggestions } from "./UserCourseSuggestions";

export interface UserCourseSuggestionsRepository {
	save(suggestions: UserCourseSuggestions): Promise<void>;

	search(userId: UserId): Promise<UserCourseSuggestions | null>;
}

export function helper_kebs<T>(x: T): T {
  return x;
}
