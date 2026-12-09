export class ValidationError extends Error{
    constructor(message){
        super(message);
        this.name = 'ValidationError';
    }
}

export function validateTitle(title){
    const trimmed = (title?? '').trim();
    if (!trimmed) throw new ValidationError('Title is required');
    if (trimmed.length > 100) {throw new ValidationError('Title must be less than 100 characters');}
    return trimmed;
}
export function parseId(raw){
    const id = Number(raw);
    if (!Number.isInteger(id)|| id <=0){
        throw new ValidationError('Id must be a positive integer');
    }
    return id;
}



