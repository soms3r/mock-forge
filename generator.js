import { faker } from '@faker-js/faker';

const methodMap = {
  uuid:          () => faker.string.uuid(),
  fullName:      () => faker.person.fullName(),
  firstName:     () => faker.person.firstName(),
  lastName:      () => faker.person.lastName(),
  email:         () => faker.internet.email(),
  username:      () => faker.internet.username(),
  avatar:        () => faker.image.avatar(),
  url:           () => faker.internet.url(),
  phone:         () => faker.phone.number(),
  pastDate:      () => faker.date.past().toISOString().split('T')[0],
  futureDate:    () => faker.date.future().toISOString().split('T')[0],
  recentDate:    () => faker.date.recent().toISOString().split('T')[0],
  boolean:       () => faker.datatype.boolean(),
  number:        () => faker.number.int(),
  price:         () => faker.commerce.price(),
  word:          () => faker.lorem.word(),
  text:          () => faker.lorem.sentence(),
  paragraph:     () => faker.lorem.paragraph(),
  city:          () => faker.location.city(),
  country:       () => faker.location.country(),
  streetAddress: () => faker.location.streetAddress(),
  zipCode:       () => faker.location.zipCode(),
  company:       () => faker.company.name(),
  jobTitle:      () => faker.person.jobTitle(),
};

export function generateResource(schema) {
  const { resource, count = 10, fields } = schema;
  const records = [];

  for (let i = 0; i < count; i++) {
    const record = {};
    for (const [fieldName, fieldType] of Object.entries(fields)) {
      const generator = methodMap[fieldType];
      record[fieldName] = generator ? generator() : null;
    }
    records.push(record);
  }

  return { resource, records };
}
