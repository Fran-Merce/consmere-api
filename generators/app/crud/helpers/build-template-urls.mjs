export const buildTemplateUrls = (modulePath, name) => {
  return [
    {
      template: 'module.ejs',
      destination: `${modulePath}/${name}.module.ts`,
    },
    {
      template: 'domain/entity.ejs',
      destination: `${modulePath}/domain/${name}.entity.ts`,
    },
    {
      template: 'domain/entity-name.ejs',
      destination: `${modulePath}/domain/${name}.name.ts`,
    },
    {
      template: 'domain/permission.ejs',
      destination: `${modulePath}/domain/${name}.permission.ts`,
    },
    {
      template: 'application/dto/dto.ejs',
      destination: `${modulePath}/application/dto/${name}.dto.ts`,
    },
    {
      template: 'application/dto/create-dto.ejs',
      destination: `${modulePath}/application/dto/create-${name}.dto.ts`,
    },
    {
      template: 'application/dto/update-dto.ejs',
      destination: `${modulePath}/application/dto/update-${name}.dto.ts`,
    },
    {
      template: 'application/dto/query-param/fields-query-params.dto.ejs',
      destination: `${modulePath}/application/dto/query-param/${name}-fields-query-params.dto.ts`,
    },
    {
      template: 'application/dto/query-param/filter-query-params.dto.ejs',
      destination: `${modulePath}/application/dto/query-param/${name}-filter-query-params.dto.ts`,
    },
    {
      template: 'application/policy/create-policy-handler.ejs',
      destination: `${modulePath}/application/policy/create-${name}.policy-handler.ts`,
    },
    {
      template: 'application/policy/read-policy-handler.ejs',
      destination: `${modulePath}/application/policy/read-${name}.policy-handler.ts`,
    },
    {
      template: 'application/policy/update-policy-handler.ejs',
      destination: `${modulePath}/application/policy/update-${name}.policy-handler.ts`,
    },
    {
      template: 'application/policy/delete-policy-handler.ejs',
      destination: `${modulePath}/application/policy/delete-${name}.policy-handler.ts`,
    },
    {
      template: 'application/repository/repository-interface.ejs',
      destination: `${modulePath}/application/repository/${name}.repository.interface.ts`,
    },
    {
      template: 'application/use-cases/crud.use-case.ejs',
      destination: `${modulePath}/application/use-cases/${name}-crud.use-case.ts`,
    },
    {
      template: 'infrastructure/database/repository.ejs',
      destination: `${modulePath}/infrastructure/database/${name}.postgres.repository.ts`,
    },
    {
      template: 'infrastructure/database/schema.ejs',
      destination: `${modulePath}/infrastructure/database/${name}.schema.ts`,
    },
    {
      template: 'interface/controller/controller.ejs',
      destination: `${modulePath}/interface/${name}.controller.ts`,
    },
    {
      template: 'tests/tests-e2e-spec.ejs',
      destination: `${modulePath}/__tests__/${name}.e2e.spec.ts`,
    },
    {
      template: 'tests/fixture/entity-fixture.ejs',
      destination: `${modulePath}/__tests__/fixture/${name}.yml`,
    },
    {
      template: 'tests/fixture/user-fixture.ejs',
      destination: `${modulePath}/__tests__/fixture/User.yml`,
    },
  ];
};
