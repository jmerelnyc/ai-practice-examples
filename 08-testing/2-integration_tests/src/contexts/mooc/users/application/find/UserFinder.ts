import { User } from "../../domain_v2/User";
import { UserDoesNotExist } from "../../domain_v2/UserDoesNotExist";
import { UserId } from "../../domain_v2/UserId";
import { UserRepository } from "../../domain_v2/UserRepository";

export class UserFinder {
	constructor(private readonly repository: UserRepository) {}

	async find(id: string): Promise<User> {
		const user = await this.repository.search(new UserId(id));

		if (user === null) {
			throw new UserDoesNotExist(id);
		}

		return user;
	}
}
