const express = require("express")
const app = express()
const methodOverride = require('method-override');
app.use(methodOverride('_method'));

const path = require("path")
app.use(express.urlencoded({ extended: true })) // middleware

app.set("view engine", "ejs")  
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "public")))   // path set for public files

const port = 5000

let records = [
    {
        id: 1,
        name: "Satyam",
        age: 20,
        about: "i am third year engg student"
    },
    {
        id: 2,
        name: "Akash",
        age: 22,
        about: "i am java developer"
    },
    {
        id: 3,
        name: "manish",
        age: 18,
        about: "i am in dubai"
    }
]

app.get('/students', (req, res) => {
    res.render("record.ejs", { records })
})

app.get('/students/new', (req, res) => {   // show form

    res.render("new.ejs")
})

app.post('/students', (req, res) => {       //create new record  
    let { name, age, about } = req.body
    records.push({ name, age, about })
    res.redirect('/students')
})

app.get('/students/:id', (req, res) => {     // show each detail
    let { id } = req.params
    let record = records.find((p) => parseInt(id) === p.id)
    res.render("detail.ejs", { record })
})

app.patch('/students/:id', (req, res) => {     //to update student record
    let { id } = req.params
    let { age, about } = req.body

    let record = records.find((p) => parseInt(id) === p.id)
    Object.assign(record, { age, about })
    res.redirect('/students')
})



app.get('/students/:id/update', (req, res) => {   //show updated records 
    let { id } = req.params
    let record = records.find((p) => parseInt(id) === p.id)
    res.render('update.ejs', { record })
})

app.delete('/students/:id', (req, res)=>{
    let {id} = req.params
     records = records.filter((p) => parseInt(id) !== p.id)
     res.redirect('/students')


})



app.listen(5000, () => {
    console.log(`Server running at ${port}`);
})