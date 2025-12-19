import { updateui } from "./inde.js";

export async function getTodo(params){
    try {
        let res= await fetch(params)

        if (!res.ok){
            throw new Error('apida muamo bor')
        }

        let data = await res.json()

        updateui(data);
        
    } catch (error) {
        console.log(error);
        
    }
}

getTodo('http://localhost:8080/todos')


export async function posttodo(params,title) {
    try {
        
        let res=await fetch(params,{
            method:'POST',
            headers:{
                'content-Type': 'application/json',
            },
            body:JSON.stringify({title})
        })
        if (!res.ok){
            throw new Error('qoshishda muamo bor')
        }
        let data= (await res).json()
    } catch (error) {
        console.log(error);
        
    }
}

posttodo('http://localhost:8080/todos')











