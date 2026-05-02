

export function copy_object(original: object): object{
    return JSON.parse(JSON.stringify(original))
}

