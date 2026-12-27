import assert from "node:assert/strict";
import test from "node:test";

import { PgDialect, getTableConfig } from "drizzle-orm/pg-core";

import * as schema from "../src/db/schema/index.ts";

const dialect = new PgDialect();

const tableExports = {
  users: "users",
  sessions: "sessions",
  accounts: "accounts",
  verifications: "verifications",
  classes: "classes",
  classCodes: "class_codes",
  classMembers: "class_members",
  subjects: "subjects",
  learningObjectives: "learning_objectives",
  learningModules: "learning_modules",
  learningMaterials: "learning_materials",
  simulations: "simulations",
  simulationAttempts: "simulation_attempts",
};

const tableConfigs = Object.fromEntries(
  Object.entries(tableExports).map(([exportName, tableName]) => {
    const config = getTableConfig(schema[exportName]);
    assert.equal(config.name, tableName);
    return [tableName, config];
  }),
);

function column(exportName, columnName) {
  const found = tableConfigs[exportName].columns.find(
    (candidate) => candidate.name === columnName,
  );
  assert.ok(found, `missing ${exportName}.${columnName}`);
  return found;
}

function findForeignKey(exportName, columnName) {
  const found = tableConfigs[exportName].foreignKeys.find((fk) =>
    fk.reference().columns.some((column) => column.name === columnName),
  );
  assert.ok(found, `missing FK on ${exportName}.${columnName}`);
  return {
    table: getTableConfig(found.reference().foreignTable).name,
    onDelete: found.onDelete ?? "no action",
  };
}

test("approved schema surfaces include the ADR-006 auth addendum", () => {
  const expectedExports = [
    ...Object.keys(tableExports),
    "userRoleEnum",
    "userStatusEnum",
    "classMemberStatusEnum",
    "publishStatusEnum",
    "validationStatusEnum",
    "materialTypeEnum",
  ].sort();

  assert.deepEqual(Object.keys(schema).sort(), expectedExports);
  for (const excluded of [
    "assessments",
    "knowledgeChunks",
    "learningProgress",
    "auditLogs",
  ]) {
    assert.equal(excluded in schema, false, `${excluded} must not be exported`);
  }
});

test("C01-03A enums match approved data dictionary values", () => {
  const expectedEnums = {
    userRoleEnum: ["admin", "teacher", "student"],
    userStatusEnum: ["active", "inactive", "suspended"],
    classMemberStatusEnum: ["active", "removed"],
    publishStatusEnum: ["draft", "published", "archived"],
    validationStatusEnum: ["REQUIRING_SCHOOL_VALIDATION", "VALIDATED"],
    materialTypeEnum: ["text", "diagram", "video", "pdf"],
  };

  for (const [exportName, values] of Object.entries(expectedEnums)) {
    assert.deepEqual(schema[exportName].enumValues, values);
  }
});

test("C01-03A tables expose approved column names", () => {
  const expectedColumns = {
    users: [
      "id",
      "name",
      "email",
      "email_verified",
      "image",
      "role",
      "status",
      "created_at",
      "updated_at",
    ],
    sessions: [
      "id",
      "user_id",
      "token",
      "expires_at",
      "ip_address",
      "user_agent",
      "created_at",
      "updated_at",
    ],
    accounts: [
      "id",
      "user_id",
      "account_id",
      "provider_id",
      "access_token",
      "refresh_token",
      "id_token",
      "access_token_expires_at",
      "refresh_token_expires_at",
      "scope",
      "password",
      "created_at",
      "updated_at",
    ],
    verifications: [
      "id",
      "identifier",
      "value",
      "expires_at",
      "created_at",
      "updated_at",
    ],
    classes: [
      "id",
      "subject_id",
      "teacher_id",
      "name",
      "academic_year",
      "is_active",
      "created_at",
    ],
    class_codes: [
      "id",
      "class_id",
      "code",
      "is_active",
      "max_uses",
      "used_count",
      "expires_at",
      "created_by",
      "created_at",
    ],
    class_members: [
      "id",
      "class_id",
      "student_id",
      "joined_via_code_id",
      "status",
      "joined_at",
    ],
    subjects: [
      "id",
      "code",
      "name",
      "grade_level",
      "phase",
      "school_name",
      "created_at",
    ],
    learning_objectives: [
      "id",
      "subject_id",
      "code",
      "title",
      "description",
      "cp_reference",
      "atp_reference",
      "validation_status",
      "sort_order",
    ],
    learning_modules: [
      "id",
      "subject_id",
      "learning_objective_id",
      "created_by",
      "title",
      "summary",
      "estimated_minutes",
      "sort_order",
      "status",
      "created_at",
      "updated_at",
    ],
    learning_materials: [
      "id",
      "module_id",
      "title",
      "type",
      "content_markdown",
      "media_url",
      "sort_order",
      "created_at",
    ],
    simulations: [
      "id",
      "module_id",
      "code",
      "title",
      "description",
      "engine_type",
      "default_config",
      "created_at",
    ],
    simulation_attempts: [
      "id",
      "simulation_id",
      "student_id",
      "input_state",
      "computed_output",
      "completed",
      "duration_seconds",
      "created_at",
    ],
  };

  for (const [exportName, columns] of Object.entries(expectedColumns)) {
    assert.deepEqual(
      tableConfigs[exportName].columns.map((c) => c.name),
      columns,
    );
  }

  for (const tableName of Object.values(tableExports)) {
    const id = column(tableName, "id");
    assert.equal(id.getSQLType(), "uuid");
    assert.equal(id.primary, true);
    assert.equal(id.notNull, true);
    assert.equal(id.hasDefault, true);
  }
});

test("ADR-006 auth addendum columns are mapped and defaulted", () => {
  assert.equal(column("users", "image").notNull, false);
  assert.equal(column("users", "image").getSQLType(), "text");
  assert.equal("password_hash" in tableConfigs.users.columns, false);
  assert.equal(column("sessions", "updated_at").notNull, true);
  assert.equal(column("sessions", "updated_at").hasDefault, true);
  assert.equal(column("accounts", "user_id").notNull, true);
  assert.equal(column("accounts", "account_id").notNull, true);
  assert.equal(column("accounts", "provider_id").notNull, true);
  assert.equal(column("accounts", "password").notNull, false);
  assert.equal(column("accounts", "created_at").notNull, true);
  assert.equal(column("accounts", "updated_at").notNull, true);
  assert.equal(column("verifications", "identifier").notNull, true);
  assert.equal(column("verifications", "value").notNull, true);
  assert.equal(column("verifications", "expires_at").notNull, true);
});
test("C01-03A approved defaults and nullability match the data dictionary", () => {
  assert.equal(column("users", "email_verified").default, false);
  assert.equal(column("users", "role").default, "student");
  assert.equal(column("users", "status").default, "active");
  assert.equal(column("sessions", "expires_at").notNull, true);
  assert.equal(column("sessions", "ip_address").notNull, false);
  assert.equal(column("sessions", "user_agent").notNull, false);
  assert.equal(column("classes", "is_active").default, true);
  assert.equal(column("class_codes", "is_active").default, true);
  assert.equal(column("class_codes", "max_uses").notNull, false);
  assert.equal(column("class_codes", "used_count").default, 0);
  assert.equal(column("class_codes", "expires_at").notNull, false);
  assert.equal(column("class_members", "joined_via_code_id").notNull, false);
  assert.equal(column("class_members", "status").default, "active");
  assert.equal(column("subjects", "grade_level").default, "X");
  assert.equal(column("subjects", "phase").default, "Phase E");
  assert.equal(
    column("subjects", "school_name").default,
    "SMK Nasional Berbah",
  );
  assert.equal(column("learning_objectives", "cp_reference").notNull, false);
  assert.equal(column("learning_objectives", "atp_reference").notNull, false);
  assert.equal(
    column("learning_objectives", "validation_status").default,
    "REQUIRING_SCHOOL_VALIDATION",
  );
  assert.equal(column("learning_modules", "summary").notNull, false);
  assert.equal(column("learning_modules", "estimated_minutes").default, 30);
  assert.equal(column("learning_modules", "status").default, "draft");
  assert.equal(column("learning_materials", "type").default, "text");
  assert.equal(column("learning_materials", "content_markdown").notNull, false);
  assert.equal(column("learning_materials", "media_url").notNull, false);
  assert.deepEqual(column("simulations", "default_config").default, {});
  assert.deepEqual(column("simulation_attempts", "input_state").default, {});
  assert.deepEqual(column("simulation_attempts", "computed_output").default, {});
  assert.equal(column("simulation_attempts", "completed").default, false);
  assert.equal(column("simulation_attempts", "duration_seconds").default, 0);
});

test("C01-03A approved unique constraints exist", () => {
  for (const [exportName, columnName] of [
    ["users", "email"],
    ["sessions", "token"],
    ["subjects", "code"],
    ["class_codes", "code"],
    ["simulations", "code"],
  ]) {
    assert.equal(column(exportName, columnName).isUnique, true);
  }

  const hasCompositeUnique = (exportName, columns) =>
    tableConfigs[exportName].uniqueConstraints.some(
      (constraint) =>
        JSON.stringify(constraint.columns.map((c) => c.name)) ===
        JSON.stringify(columns),
    );

  assert.equal(
    hasCompositeUnique("class_members", ["class_id", "student_id"]),
    true,
  );
  assert.equal(
    hasCompositeUnique("learning_objectives", ["subject_id", "code"]),
    true,
  );
  assert.equal(
    hasCompositeUnique("accounts", ["provider_id", "account_id"]),
    true,
  );
});

test("C01-03A approved foreign keys and delete actions exist", () => {
  const expectedForeignKeys = [
    ["sessions", "user_id", "users", "cascade"],
    ["classes", "subject_id", "subjects", "no action"],
    ["classes", "teacher_id", "users", "restrict"],
    ["class_codes", "class_id", "classes", "cascade"],
    ["class_codes", "created_by", "users", "no action"],
    ["class_members", "class_id", "classes", "cascade"],
    ["class_members", "student_id", "users", "no action"],
    ["class_members", "joined_via_code_id", "class_codes", "no action"],
    ["learning_objectives", "subject_id", "subjects", "no action"],
    ["learning_modules", "subject_id", "subjects", "no action"],
    [
      "learning_modules",
      "learning_objective_id",
      "learning_objectives",
      "no action",
    ],
    ["learning_modules", "created_by", "users", "no action"],
    ["learning_materials", "module_id", "learning_modules", "cascade"],
    ["simulations", "module_id", "learning_modules", "no action"],
    ["simulation_attempts", "simulation_id", "simulations", "no action"],
    ["simulation_attempts", "student_id", "users", "no action"],
  ];

  for (const [table, columnName, foreignTable, onDelete] of expectedForeignKeys) {
    assert.deepEqual(findForeignKey(table, columnName), {
      table: foreignTable,
      onDelete,
    });
  }
  assert.deepEqual(findForeignKey("accounts", "user_id"), {
    table: "users",
    onDelete: "cascade",
  });
});

test("C01-03A class code usage check and approved indexes exist", () => {
  const classCodesCheck = tableConfigs.class_codes.checks.find(
    (check) => check.name === "class_codes_usage_check",
  );
  assert.ok(classCodesCheck);
  const checkSql = dialect.sqlToQuery(classCodesCheck.value).sql;
  assert.match(checkSql, /used_count.*>= 0/);
  assert.match(checkSql, /max_uses.*IS NULL/);
  assert.match(checkSql, /used_count.*<=.*max_uses/);

  const expectedIndexes = {
    sessions: {
      idx_sessions_user_id: ["user_id"],
      idx_sessions_expires_at: ["expires_at"],
    },
    accounts: {
      idx_accounts_user_id: ["user_id"],
    },
    verifications: {
      idx_verifications_identifier: ["identifier"],
    },
    class_codes: {
      idx_class_codes_active_code: ["code"],
    },
    class_members: {
      idx_class_members_student: ["student_id", "status"],
      idx_class_members_class: ["class_id", "status"],
    },
    learning_modules: {
      idx_modules_subject_status: ["subject_id", "status", "sort_order"],
    },
  };

  for (const [exportName, indexes] of Object.entries(expectedIndexes)) {
    for (const [indexName, columns] of Object.entries(indexes)) {
      const found = tableConfigs[exportName].indexes.find(
        (index) => index.config.name === indexName,
      );
      assert.ok(found, `missing index ${indexName}`);
      assert.deepEqual(
        found.config.columns.map((c) => c.name),
        columns,
      );
      assert.equal(found.config.unique, false);
    }
  }

  const activeCodeIndex = tableConfigs.class_codes.indexes.find(
    (index) => index.config.name === "idx_class_codes_active_code",
  );
  assert.ok(activeCodeIndex.config.where);
  assert.match(
    dialect.sqlToQuery(activeCodeIndex.config.where).sql,
    /is_active.*= true/,
  );
});

test("C01-03A schema supports class-scoped ownership joins", () => {
  assert.equal(column("classes", "teacher_id").notNull, true);
  assert.equal(column("classes", "subject_id").notNull, true);
  assert.equal(column("class_members", "class_id").notNull, true);
  assert.equal(column("class_members", "student_id").notNull, true);
  assert.deepEqual(findForeignKey("classes", "teacher_id"), {
    table: "users",
    onDelete: "restrict",
  });
  assert.deepEqual(findForeignKey("class_members", "class_id"), {
    table: "classes",
    onDelete: "cascade",
  });
});
