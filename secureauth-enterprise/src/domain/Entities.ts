/**
 * Entities have a unique identity that persists over time.
 */

export interface UserProps {
    id: string;
    email: string;
    role: 'admin' | 'user' | 'guest';
    name?: string;
    phone?: string;
}

export class User {
    public readonly id: string;
    public readonly email: string;
    public readonly role: string;
    public readonly name?: string;
    public readonly phone?: string;

    constructor(props: UserProps) {
        this.id = props.id;
        this.email = props.email;
        this.role = props.role;
        this.name = props.name;
        this.phone = props.phone;
    }
}
