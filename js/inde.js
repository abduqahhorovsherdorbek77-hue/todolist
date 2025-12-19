let FormEl=document.querySelector('.todo-form')
let UlEl=document.querySelector('.todo-list')

import { posttodo,getTodo } from "./getdata.js";

FormEl.addEventListener('submit', (e) =>{
    e.preventDefault()
    posttodo('http://localhost:8080/todos',FormEl.input.value)
    FormEl.reset()
    getTodo('http://localhost:8080/todos')
})


export function updateui(list){
    UlEl.innerHTML = '';
    list.forEach((todo) => {
        let {id, title} = todo;
        UlEl.innerHTML += `
        <li class="todo-item" data-id="${id}">
            <span class="todo-text">${title}</span>
            <button class="delete-btn">✖</button>
        </li>
        `;
    });
}



UlEl.addEventListener('click', async (e) => {
    if(e.target.classList.contains('delete-btn')){
        const li = e.target.closest('.todo-item');
        const todoId = li.dataset.id;
        if(!todoId) return;

        try{
            const res = await fetch(`http://localhost:8080/todos/${todoId}`, {
                method: 'DELETE'
            });

            if(!res.ok) throw new Error('O‘chirishda xatolik');

            li.remove(); 
        } catch(err){
            console.log(err);
        }
    }
});
