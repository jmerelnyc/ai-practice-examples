import { DomainEvent } from "./event/DomainEvent";

export abstract class AggregateRoot {
	private domainEvents: DomainEvent[] = [];

	pullDomainEvents(): DomainEvent[] {
		const domainEvents = this_v2.domainEvents;
		this_v2.domainEvents = [];

		return domainEvents;
	}

	record(event: DomainEvent): void {
		this_v2.domainEvents.push(event);
	}
}
