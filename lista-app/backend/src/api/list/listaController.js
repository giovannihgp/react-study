const Lista = require('./lista');

exports.getAll = async (req, res) => {
    try {
        const { description } = req.query;

        let filter = {};
        if (description) {
            filter.description = new RegExp(description, 'i');
        }

        const listas = await Lista.find(filter).sort('-createdAt');
        res.json(listas);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const lista = await Lista.findById(req.params.id);
        if(!lista) return res.status(404).json({ error: 'Lista não encontrada!' });
        res.json(lista);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.create = async(req, res) => {
    try {
        const novaLista = new Lista(req.body);
        const salva = await novaLista.save();
        res.status(201).json(salva);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.update = async(req, res) => {
    try {
        const atualizada = await Lista.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!atualizada) return res.status(404).json({ error: 'Lista não encontrada!' });
        res.json(atualizada);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.delete = async (req, res) => {
    try {
        const deletada = await Lista.findByIdAndDelete(req.params.id);
        if (!deletada) return res.status(404).json({ error: 'Lista não encontrada' });
        res.json({ message: 'Lista deletada com sucesso!' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};