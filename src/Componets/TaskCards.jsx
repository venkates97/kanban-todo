import React from 'react'

export default function TaskCards({todo}) {
console.log(todo.id)
  return (
    <div className='w-[100%]'>
        
{/* Display TodoCards */}

<article
  class="border-2 w- border-black bg-white  text-black shadow-[4px_4px_0_0,8px_8px_0_0] shadow-black"
>
  <div class="bg-yellow-200 p-3">
    <div class="flex items-center justify-between">
      <strong class="text-xs/none font-bold uppercase">{todo.taskName}</strong>

      <div class="flex gap-1">
        <div class="size-3 border-2 border-black bg-white"></div>
        <div class="size-3 border-2 border-black bg-white"></div>
      </div>
    </div>
  </div>

  <div class="border-t-2 border-black p-4 sm:p-6">
    <h3 class="text-lg font-semibold">{todo.taskName}</h3>

    <p class="mt-2 text-sm text-pretty">
      {todo.description}
    </p>
  </div>
</article>



    </div>
  )
}
