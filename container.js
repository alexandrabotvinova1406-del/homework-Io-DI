const { Container } = require("inversify");
const BooksRepository = require("./repositories/BooksRepository");

const container = new Container();

container.bind(BooksRepository).toSelf();

module.exports = container;