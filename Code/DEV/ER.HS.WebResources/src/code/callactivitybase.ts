
export enum Operation {
    NoContact = 1,
    ContactNoAppt = 2,
    CallAndAppointment = 3,
    ClickToCall = 4
}

export enum MadeContact {
    No = 0,
    Yes = 1
}

export enum BranchCode {
    EmersonRogers = 51,
    MBA = 52
}

export class EntityDetails {
    id: string;
    name: string;
    entityType: string;

    constructor(id: string, name: string, entityType: string) {
        this.id = id;
        this.name = name;
        this.entityType = entityType;
    }
}