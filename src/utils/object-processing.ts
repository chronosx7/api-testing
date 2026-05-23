

export function copyObject(original: object): object{
    return JSON.parse(JSON.stringify(original))
}

export function replaceAt(subject:Object, path:string, value:any){
    const parts = path.split('.')
    const parent = parts.slice(0, -1).reduce((current, key) => current?.[key as keyof typeof subject], subject)
    const lastKey = parts[parts.length -1]
    if(parent !== undefined){
        parent[lastKey as keyof typeof subject] = value
    }
}