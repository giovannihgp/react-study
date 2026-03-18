export default function handler(req, res) {
    
    if(req.method === "GET") {
        cliente(req, res) 
    } else {
        res.status(405).send()
    }
}

function cliente(req, res) {
    res.status(200).json({
        id: 1,
        nome: 'Ariel',
        idade: 27,
    })
}