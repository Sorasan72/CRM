const add__name = document.querySelector("#input__name")
const add__surname = document.querySelector("#input__surname")
const add__fathername = document.querySelector("#input__fathername")
const add__phone = document.querySelector("#input__phone")
const add__email = document.querySelector("#input__email")

const modal__form__back = document.querySelector(".modal__form__back")
const edit__modal = document.querySelector(".modal__edit__form__back")
const form = document.querySelector(".form")
const add__button = document.querySelector(".main__btn")
add__button.addEventListener('click', () => {
    modal__form__back.classList.remove('hidden')
    
})

const close__btn = document.querySelector(".close__btn")
close__btn.addEventListener("click", () => {
    edit__modal.classList.add('hidden')
    modal__form__back.classList.add('hidden')
    
})
const close__edit__btn = document.querySelector(".close__edit__btn")
close__edit__btn.addEventListener("click", () => {
    edit__modal.classList.add('hidden')
    
})

const edit__form = document.querySelector(".edit__form")
const edit__name = document.querySelector("#edit__name")
const edit__surname = document.querySelector("#edit__surname")
const edit__fathername = document.querySelector("#edit__fathername")
const edit__phone = document.querySelector("#edit__phone")
const edit__email = document.querySelector("#edit__email")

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
        contacts: [
            { type: 'phone', value: add__phone.value },
            { type: 'email', value: add__email.value }
        ]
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

async function edit__user(id, updated__data) {
    const url = `http://localhost:3000/api/clients/${id}`
    try {
        const response = await fetch(url, {
            method: "PATCH",
            headers: {
                    "Content-Type": "application/json"
                },
            body: JSON.stringify(updated__data)
        })
        if (!response.ok) {
            throw new Error(`ошибка подключения к серверу: ${response.status}`)
        }
        const data = await response.json()
        console.log("Обновлено:", data)
        return data
    }
    catch (error) {
        console.error('Ошибка при запросе', error)
    }
}

let editing__id = null

edit__form.addEventListener("submit", async (event) => {
    event.preventDefault()

    if (editing__id === null) return;

    const name = edit__name.value
    const surname = edit__surname.value
    const fathername = edit__fathername.value
    const contacts = []
    const phone = edit__phone.value
    const email = edit__email.value 

    if (!name || !surname || !fathername) {
        alert('Заполните все поля')
        return
    }
    if (phone.value !== '') {
        contacts.push({ type: 'phone', value: phone })
    }
    if (email.value !== '') {
        contacts.push({ type: 'email', value: email })
    }

    const updated__user = {
        name: name,
        surname: surname,
        lastName: fathername,
        contacts: contacts  
    };

    await edit__user(editing__id, updated__user);
    edit__modal.classList.add('hidden');   
    await main();                                     
    editing__id = null;
})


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

function capitalizeFirstLetter(str) {
    if (!str) return str
    return str[0].toUpperCase() + str.slice(1);
}

const main__table = document.querySelector(".main__table")

function render__table(table__rows) {
    // main__table.innerHTML = ''
    for (let el of table__rows) {
        const table__row = document.createElement("tr")
        table__row.setAttribute('class', 'ord__row')

        let contacts = '';
        if (el.contacts && el.contacts.length > 0) {
            contacts = el.contacts.map(contact => {
                if (contact.type && contact.value) {
                    return `<span class="contact-${contact.type}">${contact.value}</span>`;
                }
                return `<span>${contact}</span>`;
            }).join(', ');
        }

        table__row.innerHTML = `
            <td class="ord__bcol">${el.id}</td>
            <td class="ord__bcol">${capitalizeFirstLetter(el.surname)} ${capitalizeFirstLetter(el.name)} ${capitalizeFirstLetter(el.lastName)}</td>
            <td class="ord__bcol">${formatISODate(el.createdAt)}</td>
            <td class="ord__bcol">${formatISODate(el.updatedAt)}</td>
            <td class="ord__bcol">${contacts}</td>
        `

        const table__td__edit = document.createElement("td")
        table__td__edit.setAttribute('class', 'ord__bcol')
        const edit__btn = document.createElement('button')
        edit__btn.setAttribute('class', 'edit__btn')
        edit__btn.textContent = 'Изменить'
        table__td__edit.append(edit__btn)

        edit__btn.addEventListener('click', async (event) => {
            event.preventDefault()

            editing__id = el.id
            edit__modal.classList.remove("hidden")
        
        })

        const table__td__delete = document.createElement("td")
        table__td__delete.setAttribute('class', 'ord__bcol')
        const delete__btn = document.createElement('button')
        delete__btn.setAttribute('class', 'delete__btn')
        delete__btn.textContent = 'Удалить'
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
        main__table.innerHTML = ''
        await render__table(data)
        
    }
    catch(error) {
        console.log(error)
    }
}


// sort by ID
const sort__id = document.getElementById('sort__id') 
sort__id.addEventListener('click', async () => {
    const data = await get__users()
    const sorted = [...data].sort((num1, num2) => Number(num2.id) - Number(num1.id))
    main__table.innerHTML = ''
    render__table(sorted)
})


// sort by fio
const sort__fio = document.getElementById('sort__fio')
sort__fio.addEventListener('click', async () => {
    const data = await get__users()
    const sorted = [...data].sort((item1, item2) => item1.surname.localeCompare(item2.surname))
    main__table.innerHTML = ''
    render__table(sorted)
})

// // sort by createdAt 
const sort__createdAt = document.getElementById('sort__createdAt')
sort__createdAt.style.cursor = 'pointer'
sort__createdAt.addEventListener('click', async () => {
    const data = await get__users()
    const sorted = [...data].sort((date1, date2) => new Date(date2.createdAt) - new Date(date1.createdAt))
    main__table.innerHTML = ''
    render__table(sorted)
})

// // sort by updatedAt 
const sort__updatedAt = document.getElementById('sort__updatedAt')
sort__updatedAt.addEventListener('click', async () => {
    const data = await get__users()
    const sorted = [...data].sort((date1, date2) => new Date(date2.updatedAt) - new Date(date1.updatedAt))
    main__table.innerHTML = ''
    render__table(sorted)  
})



async function main() {
    const table__data = await get__users()
    render__table(table__data)
}

main()