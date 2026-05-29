
//     const add__form = document.createElement("form")

const add__name = document.querySelector("#input__name")
//     add__name.setAttribute('placeholder', 'Enter name')
//     add__name.setAttribute('id', 'input__name')
//     // add__name.setAttribute('type', 'number')
const add__surname = document.querySelector("#input__surname")
//     add__surname.setAttribute('placeholder', 'Enter surname')
//     add__surname.setAttribute('id', 'input__surname')
const add__fathername = document.querySelector("#input__fathername")
//     add__fathername.setAttribute('placeholder', 'Enter fathername')
//     add__fathername.setAttribute('id', 'input__fathername')
    
//     const confirm__button = document.createElement("button")
//     confirm__button.setAttribute('type', 'submit')
//     confirm__button.textContent = 'Create user'

// const add__button = document.querySelector(".main__btn")
const modal__form = document.querySelector(".modal__form")
const form = document.querySelector(".form")
const add__button = document.querySelector(".main__btn")
add__button.addEventListener('click', () => {
    modal__form.classList.remove('hidden')

})

// post запрос для отправки данных

async function add__client(client__dt) {
    const url = "http://localhost:3000/api/clients"
    try {
       const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(client__dt)
       }) 

       if (!response.ok) {
        throw new Error(`ошибка подключения к серверу: ${response.status}`)
       }

       const data = await response.json()
       console.log('Ответ от сервера', data)
    }
    catch (error) {
        console.error('Ошибка при запросе', error)
    }
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const client__data = {
        name: add__name.value,
        surname: add__surname.value,
        lastName: add__fathername.value,
        contacts: []
    }
    add__client(client__data)
})


async function get__users() {
    const url = 'http://localhost:3000/api/clients'

    const response = await fetch(url)
    const data = await response.json()
    return data
}

async function delete__user(id) {
    const url = `http://localhost:3000/api/clients/${id}`
    const response = await fetch(url, {
            method: "DELETE"
        })
    const data = await response.json()
    console.log("Удалено", data)

}

async function edit__user(id) {
    const url = `http://localhost:3000/api/clients/${id}`
    const response = await fetch(url, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedGood)
    })
    const data = await response.json()
    console.log("Обновлено:", data)
    return data
    

}

// render date
function formatISODate(isoString) {
    const date = new Date(isoString);
    
    const day = date.getUTCDate().toString().padStart(2, '0');
    const month = (date.getUTCMonth() + 1).toString().padStart(2, '0');
    const year = date.getUTCFullYear();
    const hours = date.getUTCHours().toString().padStart(2, '0');
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');
    
    return `${day}.${month}.${year} ${hours}:${minutes}`;
}

// add__client__form.addEventListener('submit', async () => {
//     // event.preventDefault()
//     const form = new FormData(add__client__form)
//     const name = form.get('name')
//     const surname = form.get('surname')
//     const fathername = form.get('fathername')

//     const client__data = {
//         name: add__name.value,
//         surname: add__surname.value,
//         lastName: add__fathername.value,
//         contacts: []
//     }

//     await add__client(client__data)
// })

const main__table = document.querySelector(".main__table")

function render__table(table__rows) {
    for (let el of table__rows) {
        const table__row = document.createElement("tr")
        table__row.setAttribute('class', 'ord__row')

        table__row.innerHTML = `
            <td class="ord__bcol">${el.id}</td>
            <td class="ord__bcol">${el.surname} ${el.name} ${el.lastName}</td>
            <td class="ord__bcol">${formatISODate(el.createdAt)}</td>
            <td class="ord__bcol">${formatISODate(el.updatedAt)}</td>
            <td class="ord__bcol">contacts</td>
        `

        const table__td__edit = document.createElement("td")
        table__td__edit.setAttribute('class', 'ord__bcol')
        const edit__btn = document.createElement('button')
        edit__btn.setAttribute('class', 'edit__btn')
        edit__btn.textContent = 'edit'
        table__td__edit.append(edit__btn)

        // const edit__btn = document.querySelector(".edit__btn")
        // edit__btn.addEventListener('click', () => {

        // })
        const table__td__delete = document.createElement("td")
        table__td__delete.setAttribute('class', 'ord__bcol')
        const delete__btn = document.createElement('button')
        delete__btn.setAttribute('class', 'delete__btn')
        delete__btn.textContent = 'delete'
        table__td__delete.append(delete__btn)

        delete__btn.addEventListener('click', async (event) => {
            event.preventDefault()
            
            if (confirm('Вы действительно хотите удалить пользователя?')) {
                await delete__user(el.id)
                await main()
            }
            
        })
        
        table__row.append(table__td__edit, table__td__delete)
        main__table.append(table__row)

    }
    
}

// search
let timeout
const input__search = document.querySelector(".header__search")

input__search.addEventListener('input', () => {
    // console.log(input__search.value)
    clearTimeout(timeout)
    timeout = setTimeout(() => {
        search__clients(input__search.value)
    }, 300)
    
})

async function search__clients(search__string) {
    const url = `http://localhost:3000/api/clients?search=${search__string}`

    try {
        const response = await fetch(url) 
        const data = await response.json()
        // main__table.style.display = 'none'
        // return data
    }
    catch(error) {
        console.log(error)
    }
}

// const data = await get__users()
// for (let el of data) {
//     const sort__id = document.getElementById('sort__id')    
//     sort__id.addEventListener('click', async () => {
//         const id = [Number(el.id)]
//         console.log(id.sort((num1, num2) => num1 - num2))

//     })

//     const sort__fio = document.getElementById('sort__fio')
//     sort__fio.addEventListener('click', async () => {
//         const id = [Number(el.id)]
//         console.log(id.sort((num1, num2) => num1 - num2))
// })
// }

// sort by ID
const sort__id = document.getElementById('sort__id') 
sort__id.addEventListener('click', async () => {
    const data = await get__users()
    let res = []
    for (let el of data) {
        res.push(Number(el.id))
    }
    console.log(res.sort((num1, num2) => num1 - num2))
})


// sort by fio
const sort__fio = document.getElementById('sort__fio')
sort__fio.addEventListener('click', async () => {
    const data = await get__users()
    let res = []
    for (let el of data) {  
        res.push(el.surname)
    }
    console.log(res.sort())
})

// // sort by createdAt 
const sort__createdAt = document.getElementById('sort__createdAt')
sort__createdAt.style.cursor = 'pointer'
sort__createdAt.addEventListener('click', async () => {
    const data = await get__users()
    let res = []
    for (let el of data) {
        res.push(new Date(el.createdAt))
    }
    console.log(res.sort((date1, date2) => date1 - date2))
})

// // sort by updatedAt 
const sort__updatedAt = document.getElementById('sort__updatedAt')
sort__updatedAt.addEventListener('click', async () => {
    const data = await get__users()
    let res = []
    for (let el of data) {
        res.push(new Date(el.updatedAt))
    }
    console.log(res.sort((date1, date2) => date1 - date2))    
})



// sort strings
// const names = ['apple', 'xray', 'banana', 'arbuz', 'miki', 'sororos', 'groer']
// console.log(names.sort())
// console.log(names) // changes original

// sort numbers
// const numbers = [1, 4, 8, 10, 2, 3, 0, 7]
// console.log(numbers.sort()) // 10 in front

// console.log(numbers.sort((num1, num2) => num2 - num1))

// sort dates 
// const dates = [
//     new Date("2026-05-01"),
//     new Date("2016-05-01"),
//     new Date("2015-05-21")
// ]
// console.log(dates.sort((date1, date2) => date1 - date2))





async function main() {
    const table__data = await get__users()
    render__table(table__data)

    
}

main()