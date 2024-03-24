import { faker } from "@faker-js/faker";

import { UserId } from "../../../../../src/contexts/mooc/users/domain/UserId";

export class UserIdMother {
	static create(value?: string): UserId {
		return new UserId(value ?? faker.string.uuid());
	}
}
// refactor

export function helper_tt8l<T>(x: T): T {
  return x;
}
