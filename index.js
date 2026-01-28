const http = require("http")
const uuid = require("uuid")
const { read_file, write_file } = require("./api/file-system.js")
//CRUD
const options = { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }

const app = http.createServer((req, res) => {
    const reqId = req.url.split("/")[req.url.split("/").pop]

    /// student
    //get
    if (req.url === "/all_students" && req.method === "GET") {
        const fileData = read_file("student.json")

        res.writeHead(200, options)
        res.end(JSON.stringify(fileData))
    }
    //get one
    if (req.url === `/get_student/${reqId}` && req.method === "GET") {
        const fileData = read_file("student.json")
        const foundedStudent = fileData.find((item) => item.id === reqId)
        if (!foundedStudent) {
            res.writeHead(404, options)
            return res.end(
                JSON.stringify({
                    massage: "Student not found"
                })
            )
        }


    }
    //post
    if (req.url === "/add_students" && req.method === 'POST') {
        req.on("data", (userData) => {
            console.log(JSON.parse(userData));
            const data = JSON.parse(userData)
            const { name, age, major } = data
            const fileData = read_file("student.json")
            fileData.push({
                id: uuid.v4(),
                name,
                age,
                major
            })
            write_file("student.json", fileData)
            res.writeHead(201, options)
            res.end(JSON.stringify({
                massage: "created"
            }))

        })
    }
    //update
    if (req.url === "/update_student" + reqId && req.method === "PUT") {
        req.on("data", (chunk) => {
            const data = JSON.parse(chunk)
            const { name, age, major } = data
            const fileData = read_file("student.json")
            const foundedStudent = fileData.find((item) => item.id === reqId)
            if (!foundedStudent) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    massage: "studentg not found"
                }))
            }
            fileData.forEach((item) => {
                if (item.id === reqId) {
                    item.name = name ? name : item.name
                    item.age = age ? age : item.age
                    item.major = major ? major : item.major
                }
            })
            res.writeHead(200, options)
            write_file("student.json", fileData)
            res.end(JSON.stringify({
                massage: "update"
            }))
        })
    }
    //delate
    if (req.url === "/delete_student" + req.id && req.method === "DELETE") {
        const fileData = read_file("student.json")

        const foundedStudent = fileData.find((item) => item.id === reqId)

        if (!foundedStudent) {
            res.writeHead(404, options)
            return res.end(JSON.stringify({
                massage: "studentg not found"
            }))
        }

        fileData.forEach((item, idx) => {
            if (item.id === reqId) {
                fileData.splice(idx, 1)

            }
        })

        res.writeHead(200, options)
        write_file("student.json", fileData)
        res, end(
            JSON.stringify({
                massage: "deleted"
            })
        )





    }
    ///hospital
    //get
    if (req.url === "/all_drugs" && req.method === "GET") {
        const fileData = read_file("hospital.json")

        res.writeHead(200, options)
        res.end(JSON.stringify(fileData))
    }
    //get one
    if (req.url === `/ get_drugs/${reqId}` && req.method === "PUT") {
        const fileData = read_file("hospital.json")
        const foundedDrugs = fileData.find((item) => item.id === reqId)
        if (!foundedDrugs) {
            res.writeHead(404, options)
            return res.end(
                JSON.stringify({
                    massage: " not found"
                })
            )
        }


    }
    //post
    if (req.url === "/add_drugs" && req.method === 'POST') {
        req.on("data", (userData) => {
            console.log(JSON.parse(userData));
            const data = JSON.parse(userData)
            const { title, price, } = data
            const fileData = read_file("hospital.json")
            fileData.push({
                id: uuid.v4(),
                title,
                price
            })
            write_file("hospital.json", fileData)
            res.writeHead(201, options)
            res.end(JSON.stringify({
                massage: "created"
            }))

        })
    }
    //update
    if (req.url === "/update_drugs" + reqId && req.method === "PUT") {
        req.on("data", (chunk) => {
            const data = JSON.parse(chunk)
            const { title,price } = data
            const fileData = read_file("student.json")
            const foundedDrugs = fileData.find((item) => item.id === reqId)
            if (!foundedDrugs) {
                res.writeHead(404, options)
                return res.end(JSON.stringify({
                    massage: " not found"
                }))
            }
            fileData.forEach((item) => {
                if (item.id === reqId) {
                    item.title = title ? title : item.title
                    item.price = price? price: item.price
                   
                }
            })
            res.writeHead(200, options)
            write_file("hospital.json", fileData)
            res.end(JSON.stringify({
                massage: "update"
            }))
        })
    }
    //delate
    if (req.url === "/delete_drugs" + req.id && req.method === "DELETE") {
        const fileData = read_file("drugs.json")

        const foundedDrugs = fileData.find((item) => item.id === reqId)

        if (!foundedDrugs) {
            res.writeHead(404, options)
            return res.end(JSON.stringify({
                massage: " not found"
            }))
        }

        fileData.forEach((item, idx) => {
            if (item.id === reqId) {
                fileData.splice(idx, 1)

            }
        })

        res.writeHead(200, options)
        write_file("hospital.json", fileData)
        res, end(
            JSON.stringify({
                massage: "deleted"
            })
        )





    }



})

app.listen(4000, () => {
    console.log("Server is running", 4000)
})