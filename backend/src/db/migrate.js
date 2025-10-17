module.exports = async function(knex) {
  // create help_requests table
  const existsHR = await knex.schema.hasTable('help_requests');
  if (!existsHR) {
    await knex.schema.createTable('help_requests', (t) => {
      t.uuid('id').primary();
      t.string('customer_id').nullable();
      t.string('customer_name').nullable();
      t.text('question').notNullable();
      t.text('meta').nullable();
      t.string('status').notNullable().defaultTo('pending');
      t.string('assigned_to').nullable();
      t.text('resolution_note').nullable();
      t.timestamp('created_at').defaultTo(knex.fn.now());
      t.timestamp('updated_at').defaultTo(knex.fn.now());
      t.timestamp('resolved_at').nullable();
    });
    console.log('Created table: help_requests');
  }

  // create knowledge table
  const existsKB = await knex.schema.hasTable('knowledge');
  if (!existsKB) {
    await knex.schema.createTable('knowledge', (t) => {
      t.uuid('id').primary();
      t.string('question_hash').notNullable().unique();
      t.text('question_text').notNullable();
      t.text('answer_text').notNullable();
      t.string('source').defaultTo('supervisor');
      t.text('tags').nullable();
      t.integer('usage_count').defaultTo(0);
      t.timestamp('created_at').defaultTo(knex.fn.now());
      t.timestamp('updated_at').defaultTo(knex.fn.now());
    });
    console.log('Created table: knowledge');
  }
};
