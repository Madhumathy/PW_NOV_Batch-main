//use test.extend() to create custom fixture

/*

1. import test & rename test
2. generic datatype 
3. extend
4. use

*/


import {test as basetest} from '@playwright/test'

type fixture1 = {
    fixture1:string
}

type worker={
    workerfixture:any
}

// <> -> Generic Datatype
// 1. before use, use, after use

export const test=basetest.extend<fixture1, worker>({
    fixture1:async({},use)=>{
        //before use 
        const fixture1= "Playwright session"
        console.log("before executing use stmt -fixture1")
        //use - will run the test form where fixture is called
        await use(fixture1)
        //after use 
        console.log("after executing use fixture1")
    }
    ,
    workerfixture:[async({},use)=>{
        //before
        const workerfixture="worker fixture"
        console.log("before executing workerfixture")
        //use - will run the test form where fixture is called
        await use(workerfixture)
        //after
        console.log("after executing worker fixture")},{scope:"worker"}]
    })
