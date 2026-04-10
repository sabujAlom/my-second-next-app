
import React from 'react';

const todosPage = async() => {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos');
    const todos = await res.json();
    console.log(todos)
    return (
        <div>
            <h2>{todos.length}</h2>
            <div>
                {
                    todos.map(todo => (
                        <div className='border mb-4' key={todo.id}>
                            <h3>{todo.id}</h3>
                            <h4>{todo.title}</h4>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default todosPage;