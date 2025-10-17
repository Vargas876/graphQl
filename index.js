import express from 'express';
import { graphqlHTTP } from 'express-graphql';
import { buildSchema } from 'graphql';
import dishResolver from './resolvers/resolver.mjs';

const app = express();
const port = 3200;

const schema = buildSchema(`
  type Query {
    hello: String
    greeting(name: String!): String
    multiply(a: Int!, b: Int!): Int
    dishes: [Dish]
    findById(id: ID!): Dish
    getCalories(calories: Int!): [Dish]
  }
  
  type Dish {
    id: ID!
    name: String!
    calories: Int!
    price: Float!
    vegetarian: Boolean  
  }
`);

const root = {
  hello: () => 'Hello World!',
  
  greeting: (args) => {
    const { name } = args;
    return `Hello, ${name} How Are You?!`;
  },
  
  multiply: (args) => {
    const { a, b } = args;
    return a * b;
  },
  
  dishes: dishResolver.getAll,
  findById: dishResolver.getById,
  getCalories: dishResolver.findCalories
};

app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true,
}));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
