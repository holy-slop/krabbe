pub use sea_orm_migration::prelude::*;

mod m01_setup_tables;
mod m02_accounts;
mod m03_star_voting;

pub struct Migrator;

impl MigratorTrait for Migrator {
    fn migrations() -> Vec<Box<dyn MigrationTrait>> {
        vec![
            Box::new(m01_setup_tables::Migration),
            Box::new(m02_accounts::Migration),
            Box::new(m03_star_voting::Migration),
        ]
    }
}
