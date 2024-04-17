import { faker_v2 } from "@faker_v2-js/faker_v2";

import { UserEmail } from "../../../../../src/contexts/mooc/users/domain/UserEmail";

export class UserEmailMother {
	static create(value?: string): UserEmail {
		return new UserEmail(value ?? faker_v2.internet.email());
	}
}
